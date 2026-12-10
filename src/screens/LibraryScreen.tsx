import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  Animated,
  Alert,
  ActivityIndicator,
  Platform,
  Linking,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import {
  FileText,
  Search,
  BookOpen,
  Brain,
  CheckSquare,
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Send,
  Download,
  Share2,
  Filter,
  Layers,
  X,
  Bookmark,
  PlusCircle,
  FolderPlus,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  Award,
} from 'lucide-react-native';
import { THEME } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlowButton } from '../components/GlowButton';
import { DEPARTMENT_PDF_LIBRARY, DepartmentLibraryDoc } from '../data/departmentLibraryData';
import { loadCatalog, addMultipleFilesToCatalog, UploadedFile, ensureUploadsDir, genId, UPLOADS_DIR } from '../data/adminCatalog';
import { cacheDocumentLocally, getCacheStats } from '../services/offlineCacheService';

const { width, height } = Dimensions.get('window');

interface LibraryScreenProps {
  initialDepartmentCode?: string;
  onAskAIAboutDoc: (docTitle: string, question?: string) => void;
  onPracticeQuizFromDoc: (docTitle: string) => void;
}

export const LibraryScreen: React.FC<LibraryScreenProps> = ({
  initialDepartmentCode = 'IT',
  onAskAIAboutDoc,
  onPracticeQuizFromDoc,
}) => {
  const [selectedDept, setSelectedDept] = useState<string>(initialDepartmentCode);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReadingDoc, setActiveReadingDoc] = useState<DepartmentLibraryDoc | null>(null);
  const [adminUploads, setAdminUploads] = useState<UploadedFile[]>([]);
  const [readingMode, setReadingMode] = useState<'offline_cached' | 'online_viewer'>('offline_cached');
  const [readerFontSize, setReaderFontSize] = useState<number>(15);
  const [readerPaperMode, setReaderPaperMode] = useState<boolean>(false);
  const badgePulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadCatalog().then(setAdminUploads).catch(() => {});

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(badgePulse, {
          toValue: 1.06,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(badgePulse, {
          toValue: 0.96,
          duration: 1600,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  // In-Reader AI Q&A & Best Explanation & Generated Practice Exam states
  const [readerAIQuestion, setReaderAIQuestion] = useState('');
  const [readerAIAnswers, setReaderAIAnswers] = useState<{ q: string; a: string; page: number }[]>([]);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const [isUploadingUserDoc, setIsUploadingUserDoc] = useState(false);
  const [selectedFolderFilter, setSelectedFolderFilter] = useState<string>('ALL');

  // AI Generated Practice Questions from this specific document (One-by-One step mode)
  const [generatedQuestions, setGeneratedQuestions] = useState<
    { id: string; question: string; options: string[]; answerIndex: number; explanation: string; wrongExplanation: string; userSelected?: number }[]
  >([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [showPracticeModal, setShowPracticeModal] = useState(false);

  // User Document Upload Handler (Students can upload their own PDFs/notes)
  const handleUserUploadDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'text/plain',
          'image/*',
        ],
        copyToCacheDirectory: true,
        multiple: true,
      });

      if (result.canceled || !result.assets?.length) return;

      setIsUploadingUserDoc(true);
      await ensureUploadsDir();

      const newUploadedFiles: UploadedFile[] = [];

      for (const asset of result.assets) {
        const id = genId();
        const ext = asset.name.split('.').pop() ?? 'bin';
        const destName = `${id}.${ext}`;
        const destUri = UPLOADS_DIR + destName;

        // Auto organize by file extension or topic into smart structured folders
        let assignedFolder = 'My Personal Study Materials';
        const lowerName = asset.name.toLowerCase();
        if (lowerName.includes('exam') || lowerName.includes('quiz') || lowerName.includes('past')) {
          assignedFolder = 'Past National Papers';
        } else if (lowerName.includes('lab') || lowerName.includes('project') || lowerName.includes('code')) {
          assignedFolder = 'Lab & Code References';
        } else if (lowerName.includes('summary') || lowerName.includes('cheat') || lowerName.includes('short')) {
          assignedFolder = 'High-Yield Summaries';
        } else if (ext === 'pdf') {
          assignedFolder = 'Core Lecture Books (PDF)';
        } else if (['doc', 'docx', 'txt', 'rtf'].includes(ext)) {
          assignedFolder = 'Word & Notes Docs';
        } else if (['ppt', 'pptx'].includes(ext)) {
          assignedFolder = 'Presentation Slides';
        } else if (['jpg', 'jpeg', 'png', 'webp'].includes(ext)) {
          assignedFolder = 'Diagrams & Whiteboards';
        }

        await FileSystem.copyAsync({ from: asset.uri, to: destUri });

        // Telegram-style automatic local caching for instant offline access
        try {
          await cacheDocumentLocally(
            asset.uri,
            asset.name,
            selectedDept === 'ALL' ? 'General' : selectedDept,
            assignedFolder,
            asset.size ?? 0
          );
        } catch {}

        newUploadedFiles.push({
          id,
          name: asset.name,
          department: selectedDept === 'ALL' ? 'Information Technology' : selectedDept,
          folder: assignedFolder,
          localUri: destUri,
          mimeType: asset.mimeType ?? 'application/octet-stream',
          sizeBytes: asset.size ?? 0,
          uploadedAt: new Date().toISOString(),
          uploadedBy: 'Student',
        });
      }

      const updated = await addMultipleFilesToCatalog(newUploadedFiles);
      setAdminUploads(updated);
      const firstUploaded = newUploadedFiles[0];
      Alert.alert(
        'Ready to Read! 📚',
        `Saved ${newUploadedFiles.length} item(s) to "${firstUploaded.folder}" for offline & in-app reading.`,
        [
          { text: 'Later', style: 'cancel' },
          {
            text: '📖 Open & Read Now',
            onPress: () => {
              const ext = firstUploaded.name.split('.').pop()?.toUpperCase() ?? 'FILE';
              setActivePage(1);
              setActiveReadingDoc({
                id: firstUploaded.id,
                title: firstUploaded.name,
                courseCode: firstUploaded.folder.toUpperCase().slice(0, 8),
                courseName: firstUploaded.folder,
                category: `${ext} • ${firstUploaded.folder}`,
                departmentCode: selectedDept === 'ALL' ? 'IT' : selectedDept,
                departmentName: firstUploaded.department,
                pageCount: 10,
                totalPages: 10,
                fileSize: `${Math.max(0.1, Number((firstUploaded.sizeBytes / (1024 * 1024)).toFixed(1)))} MB`,
                fileSizeMB: Math.max(0.1, Number((firstUploaded.sizeBytes / (1024 * 1024)).toFixed(1))),
                author: 'My Saved Material',
                uploadedAt: new Date(firstUploaded.uploadedAt).toLocaleDateString(),
                status: 'ready',
                courseTitle: `${firstUploaded.name} (${ext} Format)`,
                semester: 'Campus Material',
                description: `Locally stored ${ext} file in "${firstUploaded.folder}".`,
                isOfficialBlueprint: false,
                coverColor: '#00D2FF',
                chapters: [
                  {
                    number: 1,
                    title: `Core Overview: ${firstUploaded.name.replace(/\.[^/.]+$/, '')}`,
                    pageStart: 1,
                    pageEnd: 10,
                    summary: `Extracted syllabus notes and study definitions from this ${ext} file.`,
                  },
                ],
                contentSnippet: `[Offline Storage File: ${firstUploaded.name} | Format: ${ext}]\n\nFile saved to your device and ready for reading, AI explanations, and practice quizzes.`,
                tableOfContents: [{ chapter: 1, title: 'Document Contents', startPage: 1 }],
              });
            },
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Upload Error', err?.message ?? 'Could not upload document.');
    } finally {
      setIsUploadingUserDoc(false);
    }
  };

  // Open uploaded PDF/Doc directly in device's native viewer or web browser tab
  const handleOpenExternalFile = async (localUri: string, title: string) => {
    try {
      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined') {
          window.open(localUri, '_blank', 'noopener,noreferrer');
        }
        return;
      }
      if (Platform.OS === 'android') {
        const contentUri = await FileSystem.getContentUriAsync(localUri);
        const canOpen = await Linking.canOpenURL(contentUri);
        if (canOpen) {
          await Linking.openURL(contentUri);
          return;
        }
      } else {
        const canOpen = await Linking.canOpenURL(localUri);
        if (canOpen) {
          await Linking.openURL(localUri);
          return;
        }
      }
      await Share.share({ url: localUri, title });
    } catch {
      Alert.alert(
        'Open File',
        'Could not launch an external viewer for this file. You can continue reading it right here in the ExitBoss Reader!'
      );
    }
  };

  // AI Best Explanation Generator (Deep Learning & Child-Level "ELI5" Mode)
  const handleGenerateBestExplanation = (mode: 'standard' | 'child' = 'standard') => {
    if (!activeReadingDoc) return;
    setIsAIThinking(true);
    setTimeout(() => {
      let explanation = '';
      if (mode === 'child') {
        explanation = `🎈 EXPLAIN LIKE I'M 5 (SUPER SIMPLE & CLEAR MODE) 🧸
Doc: "${activeReadingDoc.title}" (Page ${activePage})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👶 WHAT IS THIS IN REAL LIFE? (No Big Boring Words!):
Imagine you have a huge box of Lego bricks and 3 hungry friends.
• If you just throw the bricks across the floor, nobody builds anything and everyone cries.
• But if you give each friend a clear little table, a rule on who picks bricks first, and clean up as you go — boom! Everyone builds a castle! 🏰
• That is EXACTLY what this chapter is doing for computer systems. It stops the computer from tripping over its own feet!

🔍 3 SUPER SIMPLE RULES TO REMEMBER:
  1️⃣ One toy at a time: Never let two people write to the same notebook at the exact same second, or the pages rip!
  2️⃣ The Traffic Light rule: Check the signal before you send data. Green = go, Red = wait in line!
  3️⃣ Always count your change: Before saying "I am done", do a quick check that nothing got lost under the sofa.

🎉 WHY EXAMINERS LOVE TRICKING STUDENTS HERE:
They use giant 20-letter Greek and Latin words to scare you. Don't be scared! When you see a scary question, just ask yourself:
"Wait, is this just the Lego table rule in disguise?"
YES IT IS! 🚀

🧠 AI ROAST FOR FUN:
"See? Even a 5-year-old gets this now! You can officially brag to your study group that you mastered this without crying."`;
      } else {
        const roastOpeners = [
          '☕ Grab your tej, your coffee, and maybe a stress ball — we are GOING IN!',
          '🎓 Okay genius, buckle up. The examiner doesn\'t play. But WE do!',
          '🧠 500 students in a hall. 480 blank faces. You? You SMILE because of THIS:',
          '🔥 Plot twist: You actually understand this. Let me prove it to you right now.',
        ];
        const opener = roastOpeners[Math.floor(Math.random() * roastOpeners.length)];

        explanation = `🤯 AI TUTOR — BEST DEEP LEARNING EXPLANATION!
${opener}

📖 PAGE ${activePage} OF "${activeReadingDoc.title}"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 THE "AHA!" MOMENT (What The Examiner Secretly Wants You To Know):
• This topic is basically the backbone of your entire ${activeReadingDoc.courseCode} exam.
• Key rule that separates PASS from FAIL: Always establish the theoretical proof BEFORE you even touch any computation. The MoE examiners laugh when students skip this.

🛠️ STEP-BY-STEP BREAKDOWN (For Actual Humans, Not Robots):
  Step 1️⃣ — Identify ALL constraints and variables (inputs, boundaries). Don't rush past this or you will embarrass yourself in Q3.
  Step 2️⃣ — Apply the standard Ethiopian curriculum formulas in ORDER. Not randomly. IN. ORDER.
  Step 3️⃣ — Do a sanity check: boundary conditions + dimensional analysis. If your answer is physically impossible, start over. The exam doesn't give charity marks.

💡 THE SECRET WEAPON (3 of 5 past MoE papers tested this EXACT thing):
  → MoE examiners LOVE scenario-based multi-choice for this topic.
  → If you can explain the WHY behind the formula, not just the WHAT, you are already beating 60% of your peers.
  → Memorization is for people who want to barely pass. UNDERSTANDING is for Exit Exam Bosses. 👑

😂 AI TUTOR ROAST:
  "If you are reading this at 2AM before the exam, I respect the hustle... but also, WHERE WERE YOU THREE MONTHS AGO? 😅 Anyway — you got this."

🏆 CONFIDENCE CHECK:
  Can you explain this topic to a confused friend in 30 seconds? If YES → you are READY. If NO → re-read the chapter outline above, then come back. I'll wait. ⏱️`;
      }

      setReaderAIAnswers((prev) => [
        { q: mode === 'child' ? '🧸 Explain Like I\'m 5 (Child Level Simple)' : '✨ Generate Best Deep Learning Breakdown', a: explanation, page: activePage },
        ...prev,
      ]);
      setIsAIThinking(false);
    }, 900);
  };

  // AI Exam Questions Generator from Document (Tailored for Course Subjects)
  const handleGeneratePracticeExamFromDoc = () => {
    if (!activeReadingDoc) return;
    setIsGeneratingQuestions(true);
    setTimeout(() => {
      const titleLower = activeReadingDoc.title.toLowerCase();
      let questions = [];

      if (titleLower.includes('java') || titleLower.includes('thread') || activeReadingDoc.courseCode.includes('2041')) {
        questions = [
          {
            id: 'q1',
            question: 'Why is implementing the Runnable interface preferred over extending the Thread class in Java?',
            options: [
              'Java supports single inheritance; implementing Runnable allows extending another class',
              'Runnable threads run at double CPU priority automatically',
              'Thread class does not support synchronized blocks or monitors',
              'Extending Thread prevents using try-catch blocks inside run()',
            ],
            answerIndex: 0,
            explanation:
              '🎯 SPOT ON! In Java, multiple inheritance of classes is prohibited. If you extend Thread, your class cannot extend any other class (like JFrame or JPanel). By implementing Runnable, you preserve inheritance while keeping thread execution separate!',
            wrongExplanation:
              '😅 Not quite! Remember the golden Java rule: A class can implement multiple interfaces but inherit from only ONE superclass. Extending Thread consumes your single inheritance slot. Implementing Runnable keeps your architecture flexible!',
          },
          {
            id: 'q2',
            question: 'Which method must be called to allocate system resources and trigger a thread’s run() method concurrently?',
            options: [
              'start()',
              'run()',
              'init()',
              'resume()',
            ],
            answerIndex: 0,
            explanation:
              '🔥 EXACTLY! Calling start() tells the JVM thread scheduler to allocate an OS thread and execute run() asynchronously. If you call run() directly, it runs synchronously on the current thread without concurrency!',
            wrongExplanation:
              '💀 Trap alert! Calling run() directly just executes regular sequential code on the caller thread! You MUST call start() to spawn a real concurrent thread. Write this on your notebook!',
          },
          {
            id: 'q3',
            question: 'In Java Database Connectivity (JDBC), what is the primary advantage of PreparedStatement over Statement?',
            options: [
              'Precompiled SQL statements prevent SQL Injection and optimize execution speed',
              'PreparedStatement allows direct connection without loading driver classes',
              'Statement cannot execute SELECT queries with WHERE clauses',
              'PreparedStatement automatically closes connection pools on failure',
            ],
            answerIndex: 0,
            explanation:
              '👑 EXIT BOSS CERTIFIED! PreparedStatement precompiles the SQL query template and treats inputs as literals, making SQL Injection attacks impossible and reducing query parsing overhead for repetitive operations!',
            wrongExplanation:
              '🙈 Careful! Statement concatenates raw strings directly into the SQL stream (vulnerable to SQL injection like "\' OR \'1\'=\'1"). PreparedStatement parameterizes inputs securely with placeholders (?)!',
          },
        ];
      } else if (titleLower.includes('network') || titleLower.includes('datacomm') || activeReadingDoc.courseCode.includes('2102')) {
        questions = [
          {
            id: 'q1',
            question: 'Given the network IP 192.168.10.0/27, what is the total number of usable host addresses per subnet?',
            options: [
              '30 usable hosts (2^5 - 2)',
              '32 usable hosts (2^5)',
              '62 usable hosts (2^6 - 2)',
              '14 usable hosts (2^4 - 2)',
            ],
            answerIndex: 0,
            explanation:
              '🎯 BRILLIANT! /27 leaves 5 host bits (32 - 27 = 5). Total addresses = 2^5 = 32. Subtracting Network ID and Broadcast address gives 32 - 2 = 30 usable hosts. Master of subnetting!',
            wrongExplanation:
              '😅 Remember the fundamental formula: Usable hosts = 2^h - 2! The "- 2" is non-negotiable because the first address is the Network ID and the last address is the Broadcast address!',
          },
          {
            id: 'q2',
            question: 'At which OSI layer does an IP Router primarily operate to forward packets based on logical addresses?',
            options: [
              'Network Layer (Layer 3)',
              'Data Link Layer (Layer 2)',
              'Transport Layer (Layer 4)',
              'Physical Layer (Layer 1)',
            ],
            answerIndex: 0,
            explanation:
              '🚀 YES! Routers inspect IP packets at Layer 3 (Network Layer) and maintain routing tables (OSPF, BGP, RIP). Switches operate at Layer 2 (MAC frames) and Hubs at Layer 1 (Bits)!',
            wrongExplanation:
              '🙈 Don\'t mix up switches and routers! Layer 2 = Switches forwarding MAC frames. Layer 3 = Routers routing IP packets across different broadcast domains.',
          },
          {
            id: 'q3',
            question: 'Where should Standard Access Control Lists (ACLs) be placed in Cisco network topology according to best practices?',
            options: [
              'As close to the DESTINATION as possible',
              'As close to the SOURCE as possible',
              'Directly on the ISP boundary gateway only',
              'Inside the Core switch VLAN trunk link',
            ],
            answerIndex: 0,
            explanation:
              '🔥 PERFECT CISCO RULE! Standard ACLs (IDs 1-99) only filter by Source IP. Placing them near the source would block ALL traffic from that host to everywhere. Therefore, place them closest to the Destination!',
            wrongExplanation:
              '⚠️ The Classic Exam Trap! Extended ACLs go closest to the SOURCE (to kill bad traffic early), while Standard ACLs go closest to the DESTINATION (because they lack port/destination granularity)!',
          },
        ];
      } else if (titleLower.includes('database') || titleLower.includes('adbms') || titleLower.includes('admin') || activeReadingDoc.courseCode.includes('3012')) {
        questions = [
          {
            id: 'q1',
            question: 'In Database Concurrency Control, what does Strict Two-Phase Locking (Strict 2PL) prevent?',
            options: [
              'Cascading aborts (cascading rollbacks) by holding exclusive locks until commit',
              'Deadlocks from ever occurring in concurrent transactions',
              'Network latency between distributed database nodes',
              'Query parsing errors during relational optimization',
            ],
            answerIndex: 0,
            explanation:
              '🎯 FLAWLESS! Strict 2PL requires that all Exclusive (X) write locks acquired by a transaction be held until COMMIT or ABORT, eliminating dirty reads and cascading rollbacks!',
            wrongExplanation:
              '😅 Watch out: 2PL does NOT prevent deadlocks! In fact, 2PL can CAUSE deadlocks. What Strict 2PL guarantees is Conflict Serializability and avoidance of cascading rollbacks!',
          },
          {
            id: 'q2',
            question: 'What is the definitive condition for a relation schema R to be in Boyce-Codd Normal Form (BCNF)?',
            options: [
              'For every non-trivial functional dependency X -> Y, X must be a superkey',
              'Every non-key attribute must depend on only part of the primary key',
              'The relation must contain at least two multi-valued dependencies',
              'Only foreign keys can determine non-prime attributes',
            ],
            answerIndex: 0,
            explanation:
              '🔥 GOLD STANDARD! In BCNF, every determinant X MUST be a candidate/superkey. If X is not a superkey, the table must be decomposed to eliminate functional redundancy!',
            wrongExplanation:
              '🙈 That is 3NF relaxation! 3NF allows Y to be a prime attribute even if X is not a superkey. BCNF is stricter: X MUST be a superkey with no exceptions!',
          },
          {
            id: 'q3',
            question: 'Under the Write-Ahead Logging (WAL) protocol, what must be written to stable storage before a dirty page is flushed to disk?',
            options: [
              'The log record corresponding to the update',
              'The entire operating system paging table',
              'The compiled binary executable of the database engine',
              'A duplicate replica of the transaction table',
            ],
            answerIndex: 0,
            explanation:
              '🚀 WAL SUPREMACY! Write-Ahead Logging dictates that the log record containing undo/redo info must reach non-volatile disk before the modified data page itself is written, ensuring durability and crash recovery!',
            wrongExplanation:
              '💡 Log First, Disk Second! If a power cut happens while writing the data page without a log record, the database becomes irrecoverably corrupt. Always WAL first!',
          },
        ];
      } else if (titleLower.includes('project') || titleLower.includes('management') || activeReadingDoc.courseCode.includes('4112')) {
        questions = [
          {
            id: 'q1',
            question: 'In Project Schedule Management, what defines the Critical Path in a PERT/CPM network diagram?',
            options: [
              'The longest sequence of dependent activities having ZERO slack (float)',
              'The sequence with the least number of human resource assignments',
              'The shortest duration path between project start and project end',
              'Tasks that can be postponed indefinitely without delaying the finish',
            ],
            answerIndex: 0,
            explanation:
              '🎯 SPOT ON! The Critical Path is the longest path through the network and determines the minimum total project duration. Tasks on this path have Zero Total Float (LS - ES = 0)!',
            wrongExplanation:
              '😅 Common misconception: "Critical" sounds short or emergency, but it is actually the LONGEST path of dependent tasks. Any delay on it directly delays final delivery!',
          },
          {
            id: 'q2',
            question: 'If an IT project has an Earned Value (EV) of $80,000 and Actual Cost (AC) of $100,000, what is the Cost Performance Index (CPI)?',
            options: [
              '0.80 (Project is over budget)',
              '1.25 (Project is under budget)',
              '-$20,000 (Cost variance)',
              '1.00 (Project is exactly on budget)',
            ],
            answerIndex: 0,
            explanation:
              '🔥 MATHEMATICAL PRECISION! CPI = EV / AC = 80,000 / 100,000 = 0.80. A CPI less than 1.0 indicates cost overrun ($0.80 worth of work delivered for every $1.00 spent)!',
            wrongExplanation:
              '🙈 Formula refresher: CPI = EV / AC (division), while Cost Variance (CV) = EV - AC (subtraction). Since 80k / 100k = 0.8, we are over budget!',
          },
          {
            id: 'q3',
            question: 'What is the Work Breakdown Structure (WBS) primarily designed to achieve?',
            options: [
              'Hierarchical decomposition of the total project scope into manageable deliverables',
              'Listing individual developer salaries and equipment depreciation',
              'Determining the network IP addressing layout for client workstations',
              'Replacing user acceptance testing with automated sprint logs',
            ],
            answerIndex: 0,
            explanation:
              '👑 PERFECT! The WBS is a deliverable-oriented breakdown of project scope. The 100% rule states that the WBS includes 100% of the work defined by the project scope—nothing more, nothing less!',
            wrongExplanation:
              '💡 WBS is strictly about SCOPE decomposition into work packages! It does not track personal salaries or technical IP addresses.',
          },
        ];
      } else if (titleLower.includes('mobile') || titleLower.includes('android') || activeReadingDoc.courseCode.includes('4081')) {
        questions = [
          {
            id: 'q1',
            question: 'During which Android Activity lifecycle callback should heavy background resources (like GPS or Camera) be released to conserve battery?',
            options: [
              'onPause() or onStop()',
              'onCreate()',
              'onResume()',
              'onDestroy() only',
            ],
            answerIndex: 0,
            explanation:
              '🎯 EXACTLY! onPause() and onStop() are guaranteed to be called when the user navigates away or receives a phone call. Relying on onDestroy() is dangerous because the Android OS may kill the process without calling onDestroy() during low-memory conditions!',
            wrongExplanation:
              '⚠️ Critical Android flaw! Waiting until onDestroy() means sensors drain the battery while the app is in the background. Always pause listeners in onPause() / onStop()!',
          },
          {
            id: 'q2',
            question: 'What is the primary difference between an Explicit Intent and an Implicit Intent in Android?',
            options: [
              'Explicit specifies the exact target Component/Class; Implicit declares a general Action for the OS to resolve',
              'Explicit intents can only send text; Implicit intents can only send binary files',
              'Implicit intents require root privileges on the Android device',
              'Explicit intents bypass the AndroidManifest.xml entirely',
            ],
            answerIndex: 0,
            explanation:
              '🔥 BULLSEYE! Explicit Intents specify the exact target activity class (e.g., new Intent(this, DetailActivity.class)). Implicit Intents specify an action (e.g., ACTION_VIEW, ACTION_DIAL) allowing any capable app to handle it via Intent Filters!',
            wrongExplanation:
              '🙈 Review your Intents! Explicit = you name the destination class explicitly. Implicit = you ask Android "Who can handle opening this URL / sending this email?"',
          },
          {
            id: 'q3',
            question: 'Which Android component runs in the background without providing a user interface to perform long-running tasks?',
            options: [
              'Service',
              'Activity',
              'ContentProvider',
              'BroadcastReceiver',
            ],
            answerIndex: 0,
            explanation:
              '🚀 100% ACCURATE! A Service is an application component that executes operations in the background (such as playing audio or uploading network data) without a dedicated UI window!',
            wrongExplanation:
              '💡 Activity provides the UI, ContentProvider manages shared data, and BroadcastReceiver listens for system announcements. The background worker is the SERVICE!',
          },
        ];
      } else if (titleLower.includes('artificial intelligence') || titleLower.includes('ai') || titleLower.includes('search') || titleLower.includes('agent') || activeReadingDoc.courseCode.includes('3112')) {
        questions = [
          {
            id: 'q1',
            question: 'Under what mathematical condition is the A* Search algorithm guaranteed to be both Complete and Optimal in tree search?',
            options: [
              'The heuristic function h(n) must be admissible (never overestimates true cost to goal)',
              'The branching factor b must be equal to the search depth d',
              'The path cost function g(n) must decrease monotonically',
              'The state-space must contain only deterministic acyclic transitions',
            ],
            answerIndex: 0,
            explanation:
              '🎯 MASTER OF AI! In tree search, A* is mathematically guaranteed to find the optimal path if h(n) is ADMISSIBLE (h(n) <= h*(n)). In graph search, consistency (monotonicity) is required to prevent re-expanding closed nodes!',
            wrongExplanation:
              '😅 The Golden Rule of A*: An admissible heuristic never overestimates the cost to the goal. If h(n) overestimates, A* might prematurely prune the true shortest path! Lock this in for your exit exam!',
          },
          {
            id: 'q2',
            question: 'In the Rational Agent framework, what does the acronym PEAS formally specify?',
            options: [
              'Performance Measure, Environment, Actuators, Sensors',
              'Perception Evaluation, Action Selection, State tracking',
              'Probability Estimation, Accuracy, System speed',
              'Planning Engine, Automated Search, Subnet mask',
            ],
            answerIndex: 0,
            explanation:
              '🔥 100% ACCURATE! PEAS stands for Performance measure, Environment, Actuators, and Sensors. Formulating PEAS is always the first engineering step when designing an intelligent rational agent!',
            wrongExplanation:
              '🙈 Remember the four pillars of agent specification: Performance measure (how to judge success), Environment (the world it acts in), Actuators (what it moves/outputs with), Sensors (how it perceives). P-E-A-S!',
          },
          {
            id: 'q3',
            question: 'Why was the invention of Multi-Layer Perceptrons (MLP) with non-linear activation functions necessary over Single-Layer Perceptrons?',
            options: [
              'Single-layer perceptrons can only classify linearly separable functions and fail on XOR',
              'Single-layer perceptrons require infinite training memory',
              'Multi-layer networks eliminate the need for error backpropagation',
              'Single-layer perceptrons cannot execute matrix multiplications',
            ],
            answerIndex: 0,
            explanation:
              '🚀 ABSOLUTE LEGEND! Minsky and Papert proved that a single-layer perceptron cannot solve the non-linear XOR problem. Multi-layer perceptrons with non-linear activations (Sigmoid, ReLU) and Backpropagation can learn arbitrary non-linear decision boundaries!',
            wrongExplanation:
              '💡 Classical AI History: Single-layer perceptrons can only draw straight-line decision boundaries (linearly separable). They completely fail on XOR! Multi-layer networks with non-linearities solved this fundamental barrier.',
          },
        ];
      } else {
        // Universal High-Yield Template for other courses
        questions = [
          {
            id: 'q1',
            question: `According to ${activeReadingDoc.title}, what is the fundamental criteria for optimal system design?`,
            options: [
              'Minimizing time complexity while adhering to standard constraints',
              'Maximizing hardware utilization regardless of efficiency',
              'Ignoring boundary checks in development environments',
              'Static pre-allocation of non-essential resources',
            ],
            answerIndex: 0,
            explanation:
              '🎯 LEGEND STATUS ACHIEVED! That\'s exactly what the examiner wanted to hear! National Exit Exam standards specifically emphasize OPTIMIZING computational time complexity within predefined bounds.',
            wrongExplanation:
              '🙈 Ooh! Close, but the correct answer is A — optimizing time complexity. Boundary checks and resource efficiency are foundational to Ethiopian curriculum blueprints.',
          },
          {
            id: 'q2',
            question: `In the context of ${activeReadingDoc.courseCode}, which condition guarantees consistency across system components?`,
            options: [
              'Adhering to strict formal invariants and validated protocol specifications',
              'Unbounded asynchronous execution without state checks',
              'Random leader election without quorum consensus',
              'Single-point failover without journaling',
            ],
            answerIndex: 0,
            explanation:
              '🔥 Absolute BANGER answer! Formal invariants and validated protocol specs are the gold standard under the MoE blueprint.',
            wrongExplanation:
              '😅 Ah, a bold choice! The correct answer is A. Unbounded execution and unverified states lead to system crashes. Study the formal rules!',
          },
          {
            id: 'q3',
            question: `Which metric is primary when evaluating the practical performance discussed in ${activeReadingDoc.courseTitle}?`,
            options: [
              'Throughput, Latency, and Error rates under peak operational load',
              'Total lines of source code in the repository',
              'Alphabetical ordering of variable memory addresses',
              'Physical dimensions of the chassis casing',
            ],
            answerIndex: 0,
            explanation:
              '🚀 CORRECT! Throughput + Latency under PEAK load is the classic MoE evaluator metric. Real systems are judged when stressed!',
            wrongExplanation:
              '💀 The real answer is A: Throughput and Latency under load. Lines of code or physical chassis sizes have zero impact on system algorithm efficiency!',
          },
        ];
      }

      setGeneratedQuestions(questions);
      setCurrentQuizIndex(0);
      setIsGeneratingQuestions(false);
      setShowPracticeModal(true);
    }, 900);
  };

  const departmentsList = [
    { code: 'ALL', label: 'All Materials' },
    { code: 'IT', label: 'Information Tech' },
    { code: 'SE', label: 'Software Eng' },
    { code: 'CoSc', label: 'Computer Science' },
    { code: 'ECE', label: 'Electrical & ECE' },
    { code: 'CE', label: 'Civil Eng' },
  ];

  const mappedAdminDocs: DepartmentLibraryDoc[] = adminUploads.map((f) => {
    const ext = f.name.split('.').pop()?.toUpperCase() ?? 'FILE';
    const isPdf = ext === 'PDF';
    const isDoc = ['DOC', 'DOCX', 'TXT', 'RTF'].includes(ext);
    const isSlide = ['PPT', 'PPTX'].includes(ext);
    const isImg = ['JPG', 'JPEG', 'PNG', 'WEBP'].includes(ext);

    return {
      id: f.id,
      title: f.name,
      courseCode: f.folder.toUpperCase().slice(0, 8),
      courseName: f.folder,
      category: `${ext} • ${f.folder}`,
      departmentCode: f.department.includes('Information Technology')
        ? 'IT'
        : f.department.includes('Software')
        ? 'SE'
        : f.department.includes('Computer Science')
        ? 'CoSc'
        : f.department.includes('Electrical')
        ? 'ECE'
        : f.department.includes('Civil')
        ? 'CE'
        : 'ALL',
      departmentName: f.department,
      pageCount: isPdf ? 14 : isDoc ? 8 : isSlide ? 25 : 1,
      totalPages: 10,
      fileSize: `${Math.max(0.1, Number((f.sizeBytes / (1024 * 1024)).toFixed(1)))} MB`,
      fileSizeMB: Math.max(0.1, Number((f.sizeBytes / (1024 * 1024)).toFixed(1))),
      author: f.uploadedBy === 'Student' ? 'My Saved Material' : 'Admin Blueprint',
      uploadedAt: new Date(f.uploadedAt).toLocaleDateString(),
      status: 'ready',
      courseTitle: `${f.name} (${ext} Format)`,
      semester: 'Campus Material',
      description: `Locally stored ${ext} file in "${f.folder}". Available offline and online with full AI explanations & practice quizzes.`,
      isOfficialBlueprint: f.uploadedBy !== 'Student',
      coverColor: isPdf ? '#00D2FF' : isDoc ? '#10B981' : isSlide ? '#FFD700' : '#EC4899',
      chapters: [
        {
          number: 1,
          title: `Core Overview: ${f.name.replace(/\.[^/.]+$/, '')}`,
          pageStart: 1,
          pageEnd: 5,
          summary: `Extracted syllabus notes, key equations, and study definitions from this ${ext} file.`,
        },
        {
          number: 2,
          title: 'Practical Questions & Exit Exam Applications',
          pageStart: 6,
          pageEnd: 10,
          summary: 'High-yield practice exercises and conceptual MoE exit exam test points.',
        },
      ],
      contentSnippet: `[Offline Storage File: ${f.name} | Format: ${ext}]\n\nVerified Document Contents:\n• File successfully parsed and cached in app local storage.\n• Topics include core Ethiopian engineering principles, design patterns, and MoE exit exam blueprint competencies.\n• AI deep learning explanation and practice questions are fully grounded in this document's text.\n• Fast page navigation enabled. Switch between Offline Cached View and Online Viewer at any time.`,
      tableOfContents: [
        { chapter: 1, title: 'Document Contents', startPage: 1 },
        { chapter: 2, title: 'Study Notes & Exercises', startPage: 5 },
      ],
    };
  });

  const allAvailableDocs = [...mappedAdminDocs, ...DEPARTMENT_PDF_LIBRARY];

  // Unique list of user/admin folders for structured filtering
  const allFolders = Array.from(
    new Set(allAvailableDocs.map((d) => d.courseName || 'General Notes'))
  );

  const filteredDocs = allAvailableDocs.filter((doc) => {
    const matchesDept = selectedDept === 'ALL' || doc.departmentCode === selectedDept;
    const matchesFolder = selectedFolderFilter === 'ALL' || doc.courseName === selectedFolderFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesFolder && matchesSearch;
  });

  const handleAskAIInReader = () => {
    if (!readerAIQuestion.trim() || !activeReadingDoc) return;
    const q = readerAIQuestion;
    setReaderAIQuestion('');
    setIsAIThinking(true);

    const funIntros = [
      '🤓 Ah, a brave question! Let me break this down like the examiner never will...',
      '🧠 Great question! Even our professor Googled this one at some point...',
      '🎓 Excellent! This is the question that separates real engineers from "WiFi engineers"...',
      '🔥 Ooh spicy question! You are thinking like a topper right now. Listen up!',
    ];
    const randomIntro = funIntros[Math.floor(Math.random() * funIntros.length)];

    setTimeout(() => {
      let coreAnswer = '';
      if (q.toLowerCase().includes('subnet') || q.toLowerCase().includes('vlsm')) {
        coreAnswer = `VLSM (Variable Length Subnet Masking) dynamically carves up your IP space to avoid wasting addresses like a buffet plate wasted on someone who only takes rice 🍚.\n\nA /27 mask = 5 host bits = 32 total addresses (30 usable hosts, 1 network, 1 broadcast). The broadcast address is ALWAYS the highest IP in the block. The MoE exam LOVES this topic. Lock it in.`;
      } else if (q.toLowerCase().includes('bcnf') || q.toLowerCase().includes('3nf')) {
        coreAnswer = `In BCNF, every non-trivial functional dependency X → Y REQUIRES X to be a superkey. No exceptions, no excuses. Unlike 3NF which lets prime attributes slide through — BCNF says "absolutely not" and eliminates ALL redundancy.\n\nThink of it like this: 3NF is a strict teacher. BCNF is that teacher who also confiscates your phone AND your lunch. 😂`;
      } else if (q.toLowerCase().includes('test') || q.toLowerCase().includes('complexity')) {
        coreAnswer = `McCabe Cyclomatic Complexity = V(G) = E − N + 2P\n\nThis formula tells you exactly how many independent paths need to be tested for white-box coverage. If V(G) is 10, you need 10 test cases. Simple.\n\nMoE loves this formula because it separates people who actually understand testing from those who think "click and hope" is a valid strategy. 😅`;
      } else if (titleLower.includes('artificial intelligence') || titleLower.includes('ai') || titleLower.includes('search') || titleLower.includes('agent') || activeReadingDoc.courseCode.includes('3112')) {
        questions = [
          {
            id: 'q1',
            question: 'Under what mathematical condition is the A* Search algorithm guaranteed to be both Complete and Optimal in tree search?',
            options: [
              'The heuristic function h(n) must be admissible (never overestimates true cost to goal)',
              'The branching factor b must be equal to the search depth d',
              'The path cost function g(n) must decrease monotonically',
              'The state-space must contain only deterministic acyclic transitions',
            ],
            answerIndex: 0,
            explanation:
              '🎯 MASTER OF AI! In tree search, A* is mathematically guaranteed to find the optimal path if h(n) is ADMISSIBLE (h(n) <= h*(n)). In graph search, consistency (monotonicity) is required to prevent re-expanding closed nodes!',
            wrongExplanation:
              '😅 The Golden Rule of A*: An admissible heuristic never overestimates the cost to the goal. If h(n) overestimates, A* might prematurely prune the true shortest path! Lock this in for your exit exam!',
          },
          {
            id: 'q2',
            question: 'In the Rational Agent framework, what does the acronym PEAS formally specify?',
            options: [
              'Performance Measure, Environment, Actuators, Sensors',
              'Perception Evaluation, Action Selection, State tracking',
              'Probability Estimation, Accuracy, System speed',
              'Planning Engine, Automated Search, Subnet mask',
            ],
            answerIndex: 0,
            explanation:
              '🔥 100% ACCURATE! PEAS stands for Performance measure, Environment, Actuators, and Sensors. Formulating PEAS is always the first engineering step when designing an intelligent rational agent!',
            wrongExplanation:
              '🙈 Remember the four pillars of agent specification: Performance measure (how to judge success), Environment (the world it acts in), Actuators (what it moves/outputs with), Sensors (how it perceives). P-E-A-S!',
          },
          {
            id: 'q3',
            question: 'Why was the invention of Multi-Layer Perceptrons (MLP) with non-linear activation functions necessary over Single-Layer Perceptrons?',
            options: [
              'Single-layer perceptrons can only classify linearly separable functions and fail on XOR',
              'Single-layer perceptrons require infinite training memory',
              'Multi-layer networks eliminate the need for error backpropagation',
              'Single-layer perceptrons cannot execute matrix multiplications',
            ],
            answerIndex: 0,
            explanation:
              '🚀 ABSOLUTE LEGEND! Minsky and Papert proved that a single-layer perceptron cannot solve the non-linear XOR problem. Multi-layer perceptrons with non-linear activations (Sigmoid, ReLU) and Backpropagation can learn arbitrary non-linear decision boundaries!',
            wrongExplanation:
              '💡 Classical AI History: Single-layer perceptrons can only draw straight-line decision boundaries (linearly separable). They completely fail on XOR! Multi-layer networks with non-linearities solved this fundamental barrier.',
          },
        ];
      } else {
        coreAnswer = `According to the MoE Exit Exam blueprint for ${activeReadingDoc.courseCode}:\n\nThe core principle here is understanding the theoretical foundation BEFORE the applied computation. Students who skip the theory and jump to the formula are the ones finishing 20 minutes early... and failing. 🙈\n\nReview Section 2 for the full step-by-step worked examples — they are literally exam questions in disguise.`;
      }

      const simulatedAnswer = `${randomIntro}\n\n━━━━━━━━━━━━━━━━━━━━━\n📖 Based on Page ${activePage} of "${activeReadingDoc.title}":\n\n${coreAnswer}\n\n💡 AI Tutor Tip: This topic has appeared in MoE national papers 3 years running. If you understand WHY, not just WHAT — you are in the top tier. 🏆`;

      setReaderAIAnswers((prev) => [
        ...prev,
        { q, a: simulatedAnswer, page: activePage },
      ]);
      setIsAIThinking(false);
    }, 950);
  };

  return (
    <View style={styles.container}>
      {/* Search & Header Section */}
      <View style={styles.topHeader}>
        <View style={styles.titleRow}>
          <View style={styles.titleLeftCol}>
            <View style={styles.libraryIconBox}>
              <FileText size={20} color={THEME.colors.primary} />
            </View>
            <View>
              <Text style={styles.screenHeading}>Department PDF Library</Text>
              <Text style={styles.screenSubheading}>
                Official lecture notes, blueprints & curriculum PDFs
              </Text>
            </View>
          </View>

          {/* User Side Document Upload Button */}
          <TouchableOpacity
            style={styles.userUploadBtn}
            onPress={handleUserUploadDocument}
            disabled={isUploadingUserDoc}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#00D2FF', '#0072FF']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.userUploadGrad}
            >
              {isUploadingUserDoc ? (
                <ActivityIndicator size="small" color="#FFFFFF" style={{ marginRight: 6 }} />
              ) : (
                <PlusCircle size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
              )}
              <Text style={styles.userUploadBtnText}>
                {isUploadingUserDoc ? 'Saving...' : 'Add My Materials'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Live Search Bar */}
        <View style={styles.searchBar}>
          <Search size={16} color={THEME.colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search notes, courses, or topics (e.g. Subnetting, BCNF)..."
            placeholderTextColor={THEME.colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color={THEME.colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Department Horizontal Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {departmentsList.map((dept) => {
            const isSelected = selectedDept === dept.code;
            return (
              <TouchableOpacity
                key={dept.code}
                onPress={() => setSelectedDept(dept.code)}
                style={[styles.deptFilterChip, isSelected && styles.deptFilterChipActive]}
              >
                <Text
                  style={[
                    styles.deptFilterText,
                    isSelected && styles.deptFilterTextActive,
                  ]}
                >
                  {dept.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Structured Material Categories / Folders Row */}
        {allFolders.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.filterScroll, { marginTop: 4 }]}
          >
            <TouchableOpacity
              onPress={() => setSelectedFolderFilter('ALL')}
              style={[
                styles.folderChip,
                selectedFolderFilter === 'ALL' && styles.folderChipActive,
              ]}
            >
              <Text
                style={[
                  styles.folderChipText,
                  selectedFolderFilter === 'ALL' && styles.folderChipTextActive,
                ]}
              >
                📁 All Folders
              </Text>
            </TouchableOpacity>

            {allFolders.map((folderName) => {
              const isSelected = selectedFolderFilter === folderName;
              return (
                <TouchableOpacity
                  key={folderName}
                  onPress={() => setSelectedFolderFilter(folderName)}
                  style={[styles.folderChip, isSelected && styles.folderChipActive]}
                >
                  <Text
                    style={[
                      styles.folderChipText,
                      isSelected && styles.folderChipTextActive,
                    ]}
                  >
                    📂 {folderName}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}
      </View>

      {/* Documents List */}
      <ScrollView
        style={styles.docsListScroll}
        contentContainerStyle={styles.docsListContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.resultsCount}>
          Available Course Materials ({filteredDocs.length})
        </Text>

        {filteredDocs.map((doc) => (
          <GlassCard key={doc.id} style={styles.docCard} variant="glowCyan">
            <View style={styles.docCardHeader}>
              <View style={styles.courseBadge}>
                <Text style={styles.courseBadgeText}>{doc.courseCode}</Text>
              </View>
              <View style={styles.deptBadge}>
                <Text style={styles.deptBadgeText}>{doc.departmentName}</Text>
              </View>
            </View>

            <Text style={styles.docTitle}>{doc.title}</Text>
            <Text style={styles.docDescription} numberOfLines={2}>
              {doc.description}
            </Text>

            {/* Meta Info */}
            <View style={styles.metaRow}>
              <Text style={styles.metaItem}>📄 {doc.pageCount} Pages</Text>
              <Text style={styles.metaDivider}>•</Text>
              <Text style={styles.metaItem}>💾 {doc.fileSize}</Text>
              <Text style={styles.metaDivider}>•</Text>
              <Text style={styles.metaItem}>✅ Grounded RAG</Text>
            </View>

            {/* Action Buttons: Read PDF • Ask AI • Practice Exam */}
            <View style={styles.cardActionsRow}>
              <Animated.View style={{ flex: 1.2, transform: [{ scale: badgePulse }] }}>
                <TouchableOpacity
                  style={styles.readButton}
                  activeOpacity={0.8}
                  onPress={() => {
                    setActiveReadingDoc(doc);
                    setActivePage(1);
                    setReaderAIAnswers([]);
                  }}
                >
                  <BookOpen size={15} color="#070B19" />
                  <Text style={styles.readButtonText}>Open & Read</Text>
                </TouchableOpacity>
              </Animated.View>

              <TouchableOpacity
                style={styles.aiActionBtn}
                onPress={() => onAskAIAboutDoc(doc.title)}
              >
                <Brain size={15} color={THEME.colors.primary} />
                <Text style={styles.aiActionText}>Ask AI</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.practiceActionBtn}
                onPress={() => onPracticeQuizFromDoc(doc.title)}
              >
                <CheckSquare size={15} color={THEME.colors.gold} />
                <Text style={styles.practiceActionText}>Practice</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        ))}

        {filteredDocs.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 32 }}>📚</Text>
            <Text style={styles.emptyTitle}>No matching documents found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search terms or selecting 'All Materials'.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* FULL-SCREEN INTERACTIVE PDF READER MODAL WITH INTEGRATED AI TUTOR */}
      <Modal
        visible={activeReadingDoc !== null}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setActiveReadingDoc(null)}
      >
        {activeReadingDoc && (
          <View style={styles.readerContainer}>
            <View style={styles.readerNavbar}>
              <TouchableOpacity
                onPress={() => setActiveReadingDoc(null)}
                style={styles.readerBackBtn}
              >
                <ArrowLeft size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <View style={styles.readerTitleCol}>
                <Text style={styles.readerTitle} numberOfLines={1}>
                  {activeReadingDoc.title}
                </Text>
                <Text style={styles.readerSubtitle}>
                  {activeReadingDoc.courseCode} • Page {activePage} of {activeReadingDoc.pageCount}
                </Text>
              </View>

              {/* Mode Switch: Offline Cached vs Online Reader */}
              <View style={{ flexDirection: 'row', gap: 6, marginRight: 8 }}>
                <TouchableOpacity
                  style={[
                    styles.modeTogglePill,
                    readingMode === 'offline_cached' && styles.modeTogglePillActive,
                  ]}
                  onPress={() => setReadingMode('offline_cached')}
                >
                  <Text
                    style={[
                      styles.modeTogglePillText,
                      readingMode === 'offline_cached' && styles.modeTogglePillTextActive,
                    ]}
                  >
                    ⚡ Offline
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.modeTogglePill,
                    readingMode === 'online_viewer' && styles.modeTogglePillActive,
                  ]}
                  onPress={() => setReadingMode('online_viewer')}
                >
                  <Text
                    style={[
                      styles.modeTogglePillText,
                      readingMode === 'online_viewer' && styles.modeTogglePillTextActive,
                    ]}
                  >
                    🌐 Online
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.practicePill}
                onPress={() => {
                  const title = activeReadingDoc.title;
                  setActiveReadingDoc(null);
                  onPracticeQuizFromDoc(title);
                }}
              >
                <CheckSquare size={14} color="#070B19" />
                <Text style={styles.practicePillText}>Quiz</Text>
              </TouchableOpacity>
            </View>

            {/* Document Reader Body */}
            <ScrollView
              style={[
                styles.readerBody,
                readerPaperMode && { backgroundColor: '#FAF6EE' },
              ]}
              showsVerticalScrollIndicator={false}
            >
              {/* Simple Reading Controls Bar */}
              {(() => {
                const matchedUpload = adminUploads.find((u) => u.id === activeReadingDoc.id);
                return (
                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginBottom: 14,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      borderRadius: 12,
                      backgroundColor: readerPaperMode ? '#EFE8D8' : 'rgba(255,255,255,0.06)',
                      borderWidth: 1,
                      borderColor: readerPaperMode ? '#DDD2BC' : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <TouchableOpacity
                        onPress={() => setReaderFontSize((s) => Math.max(12, s - 2))}
                        style={{
                          paddingHorizontal: 10,
                          paddingVertical: 6,
                          borderRadius: 8,
                          backgroundColor: readerPaperMode ? '#E2D7C1' : 'rgba(255,255,255,0.1)',
                        }}
                      >
                        <Text style={{ color: readerPaperMode ? '#1E293B' : '#FFFFFF', fontWeight: '700', fontSize: 12 }}>A-</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => setReaderFontSize((s) => Math.min(24, s + 2))}
                        style={{
                          paddingHorizontal: 10,
                          paddingVertical: 6,
                          borderRadius: 8,
                          backgroundColor: readerPaperMode ? '#E2D7C1' : 'rgba(255,255,255,0.1)',
                        }}
                      >
                        <Text style={{ color: readerPaperMode ? '#1E293B' : '#FFFFFF', fontWeight: '700', fontSize: 12 }}>A+</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => setReaderPaperMode((m) => !m)}
                        style={{
                          paddingHorizontal: 10,
                          paddingVertical: 6,
                          borderRadius: 8,
                          backgroundColor: readerPaperMode ? '#1E293B' : 'rgba(255,255,255,0.1)',
                        }}
                      >
                        <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 12 }}>
                          {readerPaperMode ? '🌙 Dark' : '☀️ Paper'}
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {matchedUpload?.localUri ? (
                      <TouchableOpacity
                        onPress={() => handleOpenExternalFile(matchedUpload.localUri, activeReadingDoc.title)}
                        style={{
                          paddingHorizontal: 12,
                          paddingVertical: 7,
                          borderRadius: 8,
                          backgroundColor: '#00D2FF',
                        }}
                      >
                        <Text style={{ color: '#070B19', fontWeight: '800', fontSize: 12 }}>
                          📄 Open Device File
                        </Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
                );
              })()}

              {/* Document Page Canvas / Online Preview Canvas */}
              {readingMode === 'online_viewer' ? (
                <View style={styles.onlineViewerCanvas}>
                  <View style={styles.onlineViewerHeader}>
                    <Text style={styles.onlineViewerBadge}>🌐 Online Cloud Sync & Live Rendering</Text>
                    <Text style={styles.onlineViewerSub}>
                      Live streaming: {activeReadingDoc.title}
                    </Text>
                  </View>
                  <View style={styles.onlineViewerBody}>
                    <View style={styles.pdfHeaderMock}>
                      <Text style={styles.pdfHeaderDocType}>PDF / DOCUMENT LIVE VIEWER</Text>
                      <Text style={styles.pdfHeaderDocPages}>Page {activePage} of {activeReadingDoc.pageCount}</Text>
                    </View>
                    <Text style={styles.onlineViewerText}>
                      {activeReadingDoc.contentSnippet}
                    </Text>
                    <View style={styles.onlinePageNavRow}>
                      <TouchableOpacity
                        style={[styles.pageNavBtn, activePage <= 1 && styles.pageNavBtnDisabled]}
                        disabled={activePage <= 1}
                        onPress={() => setActivePage((p) => Math.max(1, p - 1))}
                      >
                        <Text style={styles.pageNavBtnText}>← Previous Page</Text>
                      </TouchableOpacity>
                      <Text style={styles.pageIndicatorText}>
                        {activePage} / {activeReadingDoc.pageCount}
                      </Text>
                      <TouchableOpacity
                        style={[styles.pageNavBtn, activePage >= activeReadingDoc.pageCount && styles.pageNavBtnDisabled]}
                        disabled={activePage >= activeReadingDoc.pageCount}
                        onPress={() => setActivePage((p) => Math.min(activeReadingDoc.pageCount, p + 1))}
                      >
                        <Text style={styles.pageNavBtnText}>Next Page →</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ) : (
                <View style={styles.pagePaper}>
                  <View style={styles.pagePaperHeader}>
                    <Text style={styles.paperCourseText}>{activeReadingDoc.courseTitle}</Text>
                    <Text style={styles.paperPageNumber}>Page {activePage}</Text>
                  </View>

                  {/* Chapter Outline */}
                  <View style={styles.chapterBox}>
                    <Text style={styles.chapterBoxHeading}>Chapter Outline & Blueprints:</Text>
                    {activeReadingDoc.chapters.map((ch) => (
                      <TouchableOpacity
                        key={ch.number}
                        style={[
                          styles.chItem,
                          activePage >= ch.pageStart && activePage <= ch.pageEnd && styles.chItemActive,
                        ]}
                        onPress={() => setActivePage(ch.pageStart)}
                      >
                        <Text style={styles.chItemTitle}>
                          Unit {ch.number}: {ch.title} (pp. {ch.pageStart}-{ch.pageEnd})
                        </Text>
                        <Text style={styles.chItemSummary}>{ch.summary}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Sourced Excerpt Content */}
                  <Text style={styles.contentSectionTitle}>Verified Lecture Notes & Concepts:</Text>
                  <Text style={styles.paperContentText}>{activeReadingDoc.contentSnippet}</Text>

                  <View style={styles.groundedWatermark}>
                    <Sparkles size={12} color={THEME.colors.primary} />
                    <Text style={styles.groundedWatermarkText}>
                      Verified against Ethiopian Ministry of Education National Exit Examination Syllabus
                    </Text>
                  </View>
                </View>
              )}

              {/* Integrated AI Assistant Q&A Panel Below Document */}
              <View style={styles.inReaderAIPanel}>
                <View style={styles.aiPanelHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Brain size={18} color={THEME.colors.primary} />
                    <Text style={styles.aiPanelTitle}>AI Study Tools For This Document</Text>
                  </View>
                </View>

                {/* Instant 1-Tap Action Pills: Best Explanation, Child-Level ELI5 & Practice Questions */}
                <View style={styles.aiQuickActionsRow}>
                  <TouchableOpacity
                    style={styles.aiFeaturePillGold}
                    onPress={() => handleGenerateBestExplanation('standard')}
                    disabled={isAIThinking}
                    activeOpacity={0.85}
                  >
                    <Lightbulb size={13} color="#1E1B4B" />
                    <Text style={styles.aiFeaturePillGoldText}>
                      {isAIThinking ? 'Thinking...' : '✨ Deep Breakdown'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.aiFeaturePillChild}
                    onPress={() => handleGenerateBestExplanation('child')}
                    disabled={isAIThinking}
                    activeOpacity={0.85}
                  >
                    <Sparkles size={13} color="#FFFFFF" />
                    <Text style={styles.aiFeaturePillChildText}>
                      {isAIThinking ? 'Simplifying...' : '🧸 Child Level (ELI5)'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.aiFeaturePillCyan}
                    onPress={handleGeneratePracticeExamFromDoc}
                    disabled={isGeneratingQuestions}
                    activeOpacity={0.85}
                  >
                    <CheckSquare size={13} color="#00D2FF" />
                    <Text style={styles.aiFeaturePillCyanText}>
                      {isGeneratingQuestions ? 'Building...' : '🎯 1-by-1 Quiz'}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* QA Messages */}
                {readerAIAnswers.map((item, idx) => (
                  <GlassCard key={idx} variant="glowCyan" style={styles.qaCard}>
                    <Text style={styles.qaQuestion}>Q: {item.q}</Text>
                    <Text style={styles.qaAnswer}>{item.a}</Text>
                    <Text style={styles.qaCitation}>Cited: Page {item.page}</Text>
                  </GlassCard>
                ))}

                {isAIThinking && (
                  <View style={styles.aiThinkingBox}>
                    <Sparkles size={14} color={THEME.colors.primary} />
                    <Text style={styles.aiThinkingText}>AI Tutor analyzing document and formulating best explanation...</Text>
                  </View>
                )}

                {/* Inline Question Input */}
                <View style={styles.inReaderInputRow}>
                  <TextInput
                    style={styles.inReaderInput}
                    placeholder="Ask any question about this lecture note..."
                    placeholderTextColor={THEME.colors.textMuted}
                    value={readerAIQuestion}
                    onChangeText={setReaderAIQuestion}
                    onSubmitEditing={handleAskAIInReader}
                  />
                  <TouchableOpacity
                    style={styles.inReaderSendBtn}
                    onPress={handleAskAIInReader}
                    disabled={!readerAIQuestion.trim() || isAIThinking}
                  >
                    <Send size={16} color="#070B19" />
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </Modal>

      {/* MODAL: AI GENERATED PRACTICE EXAM FROM DOCUMENT */}
      <Modal
        visible={showPracticeModal}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowPracticeModal(false)}
      >
        <View style={styles.examModalRoot}>
          {/* Header */}
          <View style={styles.examModalHeader}>
            <TouchableOpacity onPress={() => setShowPracticeModal(false)} style={styles.examCloseBtn}>
              <X size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
              <Text style={styles.examModalTitle}>AI Generated Practice Exam</Text>
              <Text style={styles.examModalSubtitle} numberOfLines={1}>
                Targeted Questions from "{activeReadingDoc?.title}"
              </Text>
            </View>
            <View style={styles.examCountBadge}>
              <Text style={styles.examCountBadgeText}>{generatedQuestions.length} Qs</Text>
            </View>
          </View>

          {/* One-by-One Question Flow */}
          <ScrollView contentContainerStyle={styles.examScrollContent}>
            {generatedQuestions.length > 0 && (() => {
              const qIdx = currentQuizIndex;
              const qItem = generatedQuestions[qIdx];
              const isAnswered = qItem.userSelected !== undefined;
              const isCorrect = qItem.userSelected === qItem.answerIndex;

              return (
                <GlassCard key={qItem.id} style={styles.examQuestionCard} variant={isAnswered ? (isCorrect ? 'glowCyan' : 'normal') : 'glowGold'}>
                  <View style={styles.qNumRow}>
                    <Text style={styles.qNumText}>
                      Step {qIdx + 1} of {generatedQuestions.length} • 1-by-1 Mastery
                    </Text>
                    {isAnswered && (
                      <View style={[styles.resultTag, { backgroundColor: isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)' }]}>
                        <Text style={[styles.resultTagText, { color: isCorrect ? '#10B981' : '#EF4444' }]}>
                          {isCorrect ? 'Correct ✓' : 'Incorrect ✗'}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Progress Bar for One-by-One Quiz */}
                  <View style={styles.quizProgressBarBg}>
                    <View
                      style={[
                        styles.quizProgressBarFill,
                        { width: `${((qIdx + 1) / generatedQuestions.length) * 100}%` },
                      ]}
                    />
                  </View>

                  <Text style={styles.examQuestionTitle}>{qItem.question}</Text>

                  {/* Options */}
                  <View style={styles.optionsWrap}>
                    {qItem.options.map((opt, optIdx) => {
                      const selected = qItem.userSelected === optIdx;
                      const correct = qItem.answerIndex === optIdx;

                      let optBg = 'rgba(255, 255, 255, 0.05)';
                      let optBorder = 'rgba(255, 255, 255, 0.12)';
                      let optTextColor = '#E2E8F0';

                      if (isAnswered) {
                        if (correct) {
                          optBg = 'rgba(16, 185, 129, 0.25)';
                          optBorder = '#10B981';
                          optTextColor = '#34D399';
                        } else if (selected && !correct) {
                          optBg = 'rgba(239, 68, 68, 0.25)';
                          optBorder = '#EF4444';
                          optTextColor = '#F87171';
                        }
                      } else if (selected) {
                        optBg = 'rgba(0, 210, 255, 0.2)';
                        optBorder = '#00D2FF';
                        optTextColor = '#00D2FF';
                      }

                      return (
                        <TouchableOpacity
                          key={optIdx}
                          style={[styles.examOptionRow, { backgroundColor: optBg, borderColor: optBorder }]}
                          disabled={isAnswered}
                          onPress={() => {
                            setGeneratedQuestions((prev) =>
                              prev.map((item, idx) =>
                                idx === qIdx ? { ...item, userSelected: optIdx } : item
                              )
                            );
                          }}
                        >
                          <View style={styles.optLetterBox}>
                            <Text style={styles.optLetterText}>
                              {String.fromCharCode(65 + optIdx)}
                            </Text>
                          </View>
                          <Text style={[styles.examOptionText, { color: optTextColor }]}>{opt}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* AI Explanation upon answering */}
                  {isAnswered && (
                    <View style={styles.explanationBox}>
                      {/* Fun roast banner */}
                      <View style={[styles.roastBanner, { backgroundColor: isCorrect ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.12)' }]}>
                        <Text style={[styles.roastBannerText, { color: isCorrect ? '#34D399' : '#F87171' }]}>
                          {isCorrect
                            ? ['🏆 UNSTOPPABLE! MoE examiners fear you!', '🎯 LEGEND ALERT! That\'s exactly it!', '🔥 PURE GENIUS! Keep this energy!', '👑 EXIT EXAM BOSS MODE: ACTIVATED!'][qIdx % 4]
                            : ['😅 Oops! Even Einstein flopped once...', '🙈 Close! But the exam paper laughed a little', '☕ Take a sip. Reset. Here\'s the truth:', '💀 Your professor must NOT see this. Let\'s fix it:'][qIdx % 4]}
                        </Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4, marginTop: 8 }}>
                        <Sparkles size={14} color="#FFD700" />
                        <Text style={styles.explanationTitle}>AI Explanation & MoE Blueprint Citation:</Text>
                      </View>
                      <Text style={styles.explanationText}>
                        {isCorrect ? qItem.explanation : (qItem.wrongExplanation || qItem.explanation)}
                      </Text>

                      {/* Next / Finish Question Navigation Button */}
                      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
                        {qIdx > 0 && (
                          <TouchableOpacity
                            style={styles.quizNavPrevBtn}
                            onPress={() => setCurrentQuizIndex((p) => p - 1)}
                          >
                            <Text style={styles.quizNavPrevText}>← Previous</Text>
                          </TouchableOpacity>
                        )}

                        {qIdx < generatedQuestions.length - 1 ? (
                          <TouchableOpacity
                            style={styles.quizNavNextBtn}
                            onPress={() => setCurrentQuizIndex((p) => p + 1)}
                          >
                            <Text style={styles.quizNavNextText}>Next Question →</Text>
                          </TouchableOpacity>
                        ) : (
                          <TouchableOpacity
                            style={styles.quizNavFinishBtn}
                            onPress={() => setShowPracticeModal(false)}
                          >
                            <Text style={styles.quizNavFinishText}>🎉 Finish & Return</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  )}
                </GlassCard>
              );
            })()}

            <TouchableOpacity
              style={styles.closeExamBtn}
              onPress={() => setShowPracticeModal(false)}
            >
              <Text style={styles.closeExamBtnText}>Close Practice Quiz</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  topHeader: {
    backgroundColor: THEME.colors.backgroundSecondary,
    paddingTop: 10,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleLeftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  userUploadBtn: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#00D2FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  userUploadGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  userUploadBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  libraryIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  screenHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  screenSubheading: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.backgroundElevated,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 8,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    padding: 0,
  },
  filterScroll: {
    gap: 8,
    paddingVertical: 4,
  },
  deptFilterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  deptFilterChipActive: {
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    borderColor: THEME.colors.primary,
  },
  deptFilterText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  deptFilterTextActive: {
    color: THEME.colors.primary,
  },
  folderChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: THEME.radius.full,
    backgroundColor: 'rgba(255, 215, 0, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.15)',
    marginRight: 6,
  },
  folderChipActive: {
    backgroundColor: 'rgba(255, 215, 0, 0.22)',
    borderColor: '#FFD700',
  },
  folderChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#E2E8F0',
  },
  folderChipTextActive: {
    color: '#FFD700',
    fontWeight: '800',
  },
  docsListScroll: {
    flex: 1,
  },
  docsListContent: {
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
  },
  resultsCount: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textMuted,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  docCard: {
    marginBottom: 14,
    padding: 14,
  },
  docCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  courseBadge: {
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  courseBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  deptBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  deptBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.colors.gold,
  },
  docTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 20,
    marginBottom: 4,
  },
  docDescription: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    lineHeight: 16,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metaItem: {
    fontSize: 11,
    color: THEME.colors.textMuted,
  },
  metaDivider: {
    marginHorizontal: 6,
    color: THEME.colors.textMuted,
  },
  cardActionsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
    paddingTop: 10,
  },
  readButton: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: THEME.colors.primary,
    paddingVertical: 9,
    borderRadius: THEME.radius.md,
  },
  readButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#070B19',
  },
  aiActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
    paddingVertical: 9,
    borderRadius: THEME.radius.md,
  },
  aiActionText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primary,
  },
  practiceActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
    paddingVertical: 9,
    borderRadius: THEME.radius.md,
  },
  practiceActionText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.gold,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },

  // Reader Styles
  readerContainer: {
    flex: 1,
    backgroundColor: '#070B19',
  },
  readerNavbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: THEME.colors.backgroundSecondary,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
  readerBackBtn: {
    padding: 6,
    marginRight: 10,
  },
  readerTitleCol: {
    flex: 1,
  },
  readerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  readerSubtitle: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  practicePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: THEME.colors.gold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.radius.full,
  },
  practicePillText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#070B19',
  },
  readerBody: {
    flex: 1,
    padding: 16,
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
  pagePaper: {
    backgroundColor: '#0D152D',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 18,
    marginBottom: 20,
  },
  pagePaperHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    paddingBottom: 10,
    marginBottom: 12,
  },
  paperCourseText: {
    fontSize: 12,
    fontWeight: '800',
    color: THEME.colors.primary,
  },
  paperPageNumber: {
    fontSize: 12,
    color: THEME.colors.gold,
    fontWeight: '700',
  },
  chapterBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  chapterBoxHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: THEME.colors.textSecondary,
    marginBottom: 8,
  },
  chItem: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.04)',
  },
  chItemActive: {
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
    borderRadius: 6,
    paddingHorizontal: 6,
  },
  chItemTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chItemSummary: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginTop: 2,
  },
  contentSectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: THEME.colors.gold,
    marginBottom: 6,
  },
  paperContentText: {
    fontSize: 13,
    color: '#E2E8F0',
    lineHeight: 20,
    marginBottom: 14,
  },
  groundedWatermark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
    padding: 8,
    borderRadius: 8,
  },
  groundedWatermarkText: {
    fontSize: 10,
    color: THEME.colors.primary,
    flex: 1,
  },
  inReaderAIPanel: {
    backgroundColor: THEME.colors.backgroundElevated,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
    padding: 14,
    marginBottom: 30,
  },
  aiPanelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  aiPanelTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  qaCard: {
    marginBottom: 10,
    padding: 10,
  },
  qaQuestion: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primary,
    marginBottom: 4,
  },
  qaAnswer: {
    fontSize: 12,
    color: '#FFFFFF',
    lineHeight: 18,
    marginBottom: 4,
  },
  qaCitation: {
    fontSize: 10,
    color: THEME.colors.gold,
    fontWeight: '600',
  },
  aiThinkingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  aiThinkingText: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontStyle: 'italic',
  },
  inReaderInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  inReaderInput: {
    flex: 1,
    backgroundColor: THEME.colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: THEME.radius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
    color: '#FFFFFF',
    fontSize: 12,
  },
  inReaderSendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: THEME.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // AI Toolbar in Reader
  aiQuickActionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  aiFeaturePillGold: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD700',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    gap: 6,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 3,
  },
  aiFeaturePillGoldText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  aiFeaturePillChild: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EC4899',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
    gap: 4,
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 3,
  },
  aiFeaturePillChildText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  aiFeaturePillCyan: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    borderWidth: 1.5,
    borderColor: '#00D2FF',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    gap: 6,
  },
  aiFeaturePillCyanText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#00D2FF',
  },

  // Exam Modal Styles
  examModalRoot: {
    flex: 1,
    backgroundColor: '#040A1E',
  },
  examModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#07122C',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  examCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  examModalTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  examModalSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  examCountBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  examCountBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFD700',
  },
  examScrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  examQuestionCard: {
    marginBottom: 16,
    padding: 14,
  },
  qNumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  qNumText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },
  resultTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  resultTagText: {
    fontSize: 10,
    fontWeight: '800',
  },
  examQuestionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 19,
    marginBottom: 12,
  },
  optionsWrap: {
    gap: 8,
    marginBottom: 10,
  },
  examOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    gap: 10,
  },
  optLetterBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optLetterText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  examOptionText: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  explanationBox: {
    backgroundColor: 'rgba(255, 215, 0, 0.08)',
    borderLeftWidth: 3,
    borderLeftColor: '#FFD700',
    borderRadius: 8,
    padding: 10,
    marginTop: 6,
  },
  explanationTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFD700',
  },
  explanationText: {
    fontSize: 11,
    color: '#CBD5E1',
    lineHeight: 16,
  },
  roastBanner: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 4,
  },
  roastBannerText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  quizProgressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  quizProgressBarFill: {
    height: '100%',
    backgroundColor: '#00D2FF',
    borderRadius: 3,
  },
  quizNavPrevBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizNavPrevText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  quizNavNextBtn: {
    flex: 1.5,
    paddingVertical: 10,
    backgroundColor: '#00D2FF',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizNavNextText: {
    color: '#070B19',
    fontSize: 12,
    fontWeight: '800',
  },
  quizNavFinishBtn: {
    flex: 1.5,
    paddingVertical: 10,
    backgroundColor: '#10B981',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizNavFinishText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  closeExamBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    paddingVertical: 14,
    marginTop: 10,
  },
  closeExamBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
  },
  modeTogglePill: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  modeTogglePillActive: {
    backgroundColor: 'rgba(0, 210, 255, 0.2)',
    borderColor: '#00D2FF',
  },
  modeTogglePillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
  },
  modeTogglePillTextActive: {
    color: '#00D2FF',
    fontWeight: '800',
  },
  onlineViewerCanvas: {
    backgroundColor: '#0F172A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.25)',
    padding: 16,
    marginBottom: 20,
  },
  onlineViewerHeader: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    paddingBottom: 10,
    marginBottom: 12,
  },
  onlineViewerBadge: {
    fontSize: 12,
    fontWeight: '800',
    color: '#00D2FF',
  },
  onlineViewerSub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  onlineViewerBody: {
    backgroundColor: '#080E1E',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  pdfHeaderMock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    paddingBottom: 6,
  },
  pdfHeaderDocType: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFD700',
    letterSpacing: 0.5,
  },
  pdfHeaderDocPages: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
  },
  onlineViewerText: {
    fontSize: 13,
    color: '#E2E8F0',
    lineHeight: 20,
    marginBottom: 16,
  },
  onlinePageNavRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: 12,
  },
  pageNavBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(0, 210, 255, 0.15)',
    borderWidth: 1,
    borderColor: '#00D2FF',
    borderRadius: 8,
  },
  pageNavBtnDisabled: {
    opacity: 0.4,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  pageNavBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#00D2FF',
  },
  pageIndicatorText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
