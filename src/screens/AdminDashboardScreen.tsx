/**
 * AdminDashboardScreen.tsx
 * Professional, clean-frame Admin Dashboard for ExitBoss AI.
 * Credentials: username = exitboss | password = exitboss
 *
 * Features:
 * - Proper React Native Modal so everything stays strictly inside screen boundaries (no cutoff / clipping).
 * - Safe area handling for status bar, notches, and navigation bars on both Web and Mobile.
 * - Simple Folder & File management:
 *    • Create new folder OR select from existing folders with 1-tap pills.
 *    • Multi-type file picker (PDF, DOC, DOCX, TXT, Images).
 *    • Clear visual cards with department, folder, file size, and deletion.
 *    • Permanent offline storage in internal device filesystem.
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  FlatList,
  Modal,
  Dimensions,
  StatusBar,
  Platform,
  SafeAreaView,
  KeyboardAvoidingView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import {
  Lock,
  LogIn,
  Upload,
  Folder,
  FolderOpen,
  FolderPlus,
  FileText,
  Trash2,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  X,
  RefreshCw,
  Shield,
  LogOut,
  Layers,
  Sparkles,
} from 'lucide-react-native';
import {
  UploadedFile,
  DEPARTMENT_OPTIONS,
  ensureUploadsDir,
  loadCatalog,
  addFileToCatalog,
  addMultipleFilesToCatalog,
  removeFileFromCatalog,
  deleteFolderFromCatalog,
  genId,
  UPLOADS_DIR,
} from '../data/adminCatalog';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const ADMIN_USER = 'exitboss';
const ADMIN_PASS = 'exitboss';

// Common Ethiopian university folder shortcuts
const SUGGESTED_FOLDERS = [
  'Lecture Notes',
  'Exit Exam Blueprint',
  'Past Papers 2024',
  'Midterm & Final Exams',
  'Laboratory Manuals',
  'Reference Textbooks',
  'Summary Cheat Sheets',
];

interface Props {
  onClose: () => void;
}

export const AdminDashboardScreen: React.FC<Props> = ({ onClose }) => {
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPass, setShowPass] = useState(false);

  // Upload state
  const [uploadMode, setUploadMode] = useState<'folder' | 'file'>('folder');
  const [department, setDepartment] = useState(DEPARTMENT_OPTIONS[0]);
  const [folderName, setFolderName] = useState('Lecture Notes');
  const [showDeptPicker, setShowDeptPicker] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uploadMessage, setUploadMessage] = useState('');

  // Catalog state
  const [catalog, setCatalog] = useState<UploadedFile[]>([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'files'>('upload');

  // Filter
  const [filterDept, setFilterDept] = useState('All');
  const [filterFolder, setFilterFolder] = useState('All');

  const refreshCatalog = useCallback(async () => {
    setIsLoadingCatalog(true);
    try {
      await ensureUploadsDir();
      const data = await loadCatalog();
      setCatalog(data);
    } catch {
      // ignore
    } finally {
      setIsLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      refreshCatalog();
    }
  }, [isLoggedIn, refreshCatalog]);

  // Extract distinct folders from current catalog + suggestions
  const existingFolders = useMemo(() => {
    const fromCatalog = catalog.map((c) => c.folder).filter(Boolean);
    const combined = Array.from(new Set([...SUGGESTED_FOLDERS, ...fromCatalog]));
    return combined;
  }, [catalog]);

  const handleLogin = () => {
    if (username.trim().toLowerCase() === ADMIN_USER && password === ADMIN_PASS) {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use exitboss / exitboss');
    }
  };

  const handlePickAndUpload = async () => {
    const cleanFolder = folderName.trim();
    if (!cleanFolder) {
      Alert.alert('Folder Required', 'Please select or type a folder name (e.g. Lecture Notes, Past Exam).');
      return;
    }

    setUploadStatus('idle');
    setUploadMessage('');
    try {
      // In folder upload mode, enable multiple: true so user can select all files inside the folder at once!
      const isMulti = uploadMode === 'folder';
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'text/plain',
          'image/*',
        ],
        copyToCacheDirectory: true,
        multiple: isMulti,
      });

      if (result.canceled || !result.assets?.length) return;

      const assets = result.assets;
      setIsUploading(true);

      await ensureUploadsDir();

      const newUploadedFiles: UploadedFile[] = [];

      for (const asset of assets) {
        const id = genId();
        const ext = asset.name.split('.').pop() ?? 'bin';
        const destName = `${id}.${ext}`;
        const destUri = UPLOADS_DIR + destName;

        await FileSystem.copyAsync({ from: asset.uri, to: destUri });

        newUploadedFiles.push({
          id,
          name: asset.name,
          department,
          folder: cleanFolder,
          localUri: destUri,
          mimeType: asset.mimeType ?? 'application/octet-stream',
          sizeBytes: asset.size ?? 0,
          uploadedAt: new Date().toISOString(),
          uploadedBy: ADMIN_USER,
        });
      }

      const updated = await addMultipleFilesToCatalog(newUploadedFiles);
      setCatalog(updated);
      setUploadStatus('success');

      if (newUploadedFiles.length === 1) {
        setUploadMessage(`"${newUploadedFiles[0].name}" uploaded to folder [${cleanFolder}]! Visible to all students offline.`);
      } else {
        setUploadMessage(`Successfully uploaded ${newUploadedFiles.length} files to folder [${cleanFolder}]! All are visible offline.`);
      }
    } catch (err: any) {
      setUploadStatus('error');
      setUploadMessage(err?.message ?? 'Failed to upload document.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = (file: UploadedFile) => {
    Alert.alert(
      'Delete Document',
      `Permanently remove "${file.name}" from ${file.folder}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updated = await removeFileFromCatalog(file.id);
            setCatalog(updated);
          },
        },
      ]
    );
  };

  const filteredCatalog = catalog.filter((item) => {
    const matchesDept = filterDept === 'All' || item.department === filterDept;
    const matchesFolder = filterFolder === 'All' || item.folder === filterFolder;
    return matchesDept && matchesFolder;
  });

  return (
    <Modal visible={true} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.safeRoot}>
        <StatusBar barStyle="light-content" backgroundColor="#040A1E" />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
        >
          {/* Top Frame Navigation Bar - Always firmly in frame */}
          <View style={styles.topBar}>
            <View style={styles.topBarLeft}>
              <View style={styles.shieldBadgeSmall}>
                <Shield size={16} color="#FFD700" />
              </View>
              <View>
                <Text style={styles.topBarTitle}>ExitBoss Admin</Text>
                <Text style={styles.topBarSubtitle}>Offline Document & Folder Hub</Text>
              </View>
            </View>

            <View style={styles.topBarActions}>
              {isLoggedIn && (
                <TouchableOpacity
                  style={styles.topIconButton}
                  onPress={() => {
                    setIsLoggedIn(false);
                    setUsername('');
                    setPassword('');
                  }}
                  accessibilityLabel="Logout"
                >
                  <LogOut size={16} color="#94A3B8" />
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.closeIconButton} onPress={onClose} accessibilityLabel="Close">
                <X size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ─────────────── LOGIN GATE ─────────────── */}
          {!isLoggedIn ? (
            <ScrollView
              contentContainerStyle={styles.loginScrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.loginBox}>
                <View style={styles.loginHeaderCenter}>
                  <View style={styles.loginCrownGlow}>
                    <Shield size={38} color="#FFD700" />
                  </View>
                  <Text style={styles.loginTitle}>Admin Sign In</Text>
                  <Text style={styles.loginDesc}>
                    Upload official blueprints, lecture notes, and past exams to make them available offline for all students.
                  </Text>
                </View>

                {loginError ? (
                  <View style={styles.errorAlert}>
                    <AlertCircle size={15} color="#EF4444" />
                    <Text style={styles.errorAlertText}>{loginError}</Text>
                  </View>
                ) : null}

                <View style={styles.formGroup}>
                  <Text style={styles.label}>Username</Text>
                  <View style={styles.inputWrapper}>
                    <Lock size={16} color="#64748B" />
                    <TextInput
                      style={styles.textInput}
                      value={username}
                      onChangeText={setUsername}
                      placeholder="Username (exitboss)"
                      placeholderTextColor="#475569"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                </View>

                <View style={styles.formGroup}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputWrapper}>
                    <Lock size={16} color="#64748B" />
                    <TextInput
                      style={styles.textInput}
                      value={password}
                      onChangeText={setPassword}
                      placeholder="Password (exitboss)"
                      placeholderTextColor="#475569"
                      secureTextEntry={!showPass}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeToggle}>
                      <Text style={styles.eyeToggleText}>{showPass ? 'HIDE' : 'SHOW'}</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity style={styles.primaryAuthBtn} activeOpacity={0.85} onPress={handleLogin}>
                  <LinearGradient
                    colors={['#FFE259', '#FFA751']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={styles.primaryAuthGrad}
                  >
                    <LogIn size={18} color="#1E1B4B" style={{ marginRight: 6 }} />
                    <Text style={styles.primaryAuthBtnText}>Login to Dashboard</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <View style={styles.credentialsHint}>
                  <Text style={styles.credHintTitle}>Default Credentials:</Text>
                  <Text style={styles.credHintBody}>Username: <Text style={styles.credBold}>exitboss</Text></Text>
                  <Text style={styles.credHintBody}>Password: <Text style={styles.credBold}>exitboss</Text></Text>
                </View>
              </View>
            </ScrollView>
          ) : (
            /* ─────────────── MAIN ADMIN VIEW ─────────────── */
            <View style={styles.mainAdminContainer}>
              {/* Tabs Switcher */}
              <View style={styles.tabSwitchContainer}>
                <TouchableOpacity
                  style={[styles.switchTab, activeTab === 'upload' && styles.switchTabActive]}
                  onPress={() => setActiveTab('upload')}
                >
                  <Upload size={15} color={activeTab === 'upload' ? '#FFD700' : '#94A3B8'} />
                  <Text style={[styles.switchTabText, activeTab === 'upload' && styles.switchTabTextActive]}>
                    Upload File / Folder
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.switchTab, activeTab === 'files' && styles.switchTabActive]}
                  onPress={() => {
                    setActiveTab('files');
                    refreshCatalog();
                  }}
                >
                  <FolderOpen size={15} color={activeTab === 'files' ? '#FFD700' : '#94A3B8'} />
                  <Text style={[styles.switchTabText, activeTab === 'files' && styles.switchTabTextActive]}>
                    Library Files ({catalog.length})
                  </Text>
                </TouchableOpacity>
              </View>

              {/* ── TAB 1: UPLOAD FOLDER & FILE ── */}
              {activeTab === 'upload' && (
                <ScrollView
                  contentContainerStyle={styles.scrollContentInFrame}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  {/* Step 1: Department */}
                  <View style={styles.cardSection}>
                    <View style={styles.sectionHeadingRow}>
                      <Layers size={16} color="#00D2FF" />
                      <Text style={styles.sectionTitle}>1. Target Department</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.selectorPill}
                      onPress={() => setShowDeptPicker(true)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.selectorPillValue} numberOfLines={1}>
                        {department}
                      </Text>
                      <ChevronDown size={16} color="#94A3B8" />
                    </TouchableOpacity>
                  </View>

                  {/* Step 2: Folder Category Selection */}
                  <View style={styles.cardSection}>
                    <View style={styles.sectionHeadingRow}>
                      <FolderPlus size={16} color="#FFD700" />
                      <Text style={styles.sectionTitle}>2. Choose or Type Folder Name</Text>
                    </View>
                    <Text style={styles.sectionHelper}>
                      Files grouped under the same folder are presented together in the student Library.
                    </Text>

                    {/* Quick Folder Suggestions Pills */}
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.folderPillsRow}
                    >
                      {existingFolders.map((f) => {
                        const isSelected = folderName.toLowerCase() === f.toLowerCase();
                        return (
                          <TouchableOpacity
                            key={f}
                            style={[styles.folderChip, isSelected && styles.folderChipActive]}
                            onPress={() => setFolderName(f)}
                          >
                            <Folder size={12} color={isSelected ? '#1E1B4B' : '#00D2FF'} />
                            <Text style={[styles.folderChipText, isSelected && styles.folderChipTextActive]}>
                              {f}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>

                    {/* Custom Folder Input Field */}
                    <View style={styles.inputWrapper}>
                      <Folder size={16} color="#64748B" />
                      <TextInput
                        style={styles.textInput}
                        value={folderName}
                        onChangeText={setFolderName}
                        placeholder="Type folder name (e.g. AI Models & Cloud 2025)"
                        placeholderTextColor="#475569"
                      />
                    </View>
                  </View>

                  {/* Step 3: Upload Mode & Action */}
                  <View style={styles.cardSection}>
                    <View style={styles.sectionHeadingRow}>
                      <Upload size={16} color="#10B981" />
                      <Text style={styles.sectionTitle}>3. Select Upload Method</Text>
                    </View>

                    {/* Mode Toggle: Folder (Multi-File) vs Single File */}
                    <View style={styles.modeToggleRow}>
                      <TouchableOpacity
                        style={[styles.modeToggleBtn, uploadMode === 'folder' && styles.modeToggleBtnActive]}
                        onPress={() => setUploadMode('folder')}
                      >
                        <FolderOpen size={16} color={uploadMode === 'folder' ? '#1E1B4B' : '#00D2FF'} />
                        <View style={{ marginLeft: 6 }}>
                          <Text style={[styles.modeToggleTitle, uploadMode === 'folder' && styles.modeToggleTitleActive]}>
                            📁 Whole Folder Upload
                          </Text>
                          <Text style={[styles.modeToggleSub, uploadMode === 'folder' && styles.modeToggleSubActive]}>
                            Upload all files in folder together
                          </Text>
                        </View>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.modeToggleBtn, uploadMode === 'file' && styles.modeToggleBtnActive]}
                        onPress={() => setUploadMode('file')}
                      >
                        <FileText size={16} color={uploadMode === 'file' ? '#1E1B4B' : '#00D2FF'} />
                        <View style={{ marginLeft: 6 }}>
                          <Text style={[styles.modeToggleTitle, uploadMode === 'file' && styles.modeToggleTitleActive]}>
                            📄 Single File Upload
                          </Text>
                          <Text style={[styles.modeToggleSub, uploadMode === 'file' && styles.modeToggleSubActive]}>
                            Pick 1 specific file to upload
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.sectionHelper}>
                      {uploadMode === 'folder'
                        ? `📁 In Folder Upload mode, you can select multiple files at once. All of them will be placed directly into [${folderName}].`
                        : `📄 In Single File mode, select one document to store into [${folderName}].`}
                    </Text>

                    <TouchableOpacity
                      style={[styles.uploadActionBtn, isUploading && { opacity: 0.6 }]}
                      onPress={handlePickAndUpload}
                      disabled={isUploading}
                      activeOpacity={0.88}
                    >
                      <LinearGradient
                        colors={uploadMode === 'folder' ? ['#FFE259', '#FFA751'] : ['#00D2FF', '#0072FF']}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.uploadActionGrad}
                      >
                        {isUploading ? (
                          <ActivityIndicator size="small" color="#1E1B4B" style={{ marginRight: 8 }} />
                        ) : uploadMode === 'folder' ? (
                          <FolderOpen size={18} color="#1E1B4B" style={{ marginRight: 8 }} />
                        ) : (
                          <Upload size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
                        )}
                        <Text style={[styles.uploadActionText, uploadMode === 'folder' && { color: '#1E1B4B' }]}>
                          {isUploading
                            ? 'Saving Offline...'
                            : uploadMode === 'folder'
                            ? `Pick & Upload Folder Files to [${folderName}]`
                            : `Pick & Upload Single File to [${folderName}]`}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>

                    {/* Status feedback alerts */}
                    {uploadStatus === 'success' && (
                      <View style={styles.successBox}>
                        <CheckCircle size={16} color="#10B981" />
                        <Text style={styles.successBoxText}>{uploadMessage}</Text>
                      </View>
                    )}
                    {uploadStatus === 'error' && (
                      <View style={styles.errorBox}>
                        <AlertCircle size={16} color="#EF4444" />
                        <Text style={styles.errorBoxText}>{uploadMessage}</Text>
                      </View>
                    )}
                  </View>

                  <TouchableOpacity
                    style={styles.viewExistingBtn}
                    onPress={() => {
                      setActiveTab('files');
                      refreshCatalog();
                    }}
                  >
                    <FolderOpen size={16} color="#00D2FF" style={{ marginRight: 6 }} />
                    <Text style={styles.viewExistingText}>View All Uploaded Files ({catalog.length}) →</Text>
                  </TouchableOpacity>
                </ScrollView>
              )}

              {/* ── TAB 2: LIBRARY FILES VIEW ── */}
              {activeTab === 'files' && (
                <View style={styles.filesTabContainer}>
                  {/* Department Horizontal Filters */}
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterScrollTrack}
                  >
                    {['All', ...DEPARTMENT_OPTIONS].map((dept) => {
                      const isSel = filterDept === dept;
                      return (
                        <TouchableOpacity
                          key={dept}
                          style={[styles.filterTag, isSel && styles.filterTagActive]}
                          onPress={() => setFilterDept(dept)}
                        >
                          <Text style={[styles.filterTagText, isSel && styles.filterTagTextActive]}>
                            {dept === 'All' ? 'All Depts' : dept.split(' ')[0]}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>

                  {isLoadingCatalog ? (
                    <View style={styles.centeredFeedback}>
                      <ActivityIndicator size="large" color="#00D2FF" />
                      <Text style={styles.feedbackText}>Loading local catalog...</Text>
                    </View>
                  ) : filteredCatalog.length === 0 ? (
                    <View style={styles.centeredFeedback}>
                      <Folder size={46} color="#1E293B" />
                      <Text style={styles.emptyTitle}>No files in this folder</Text>
                      <Text style={styles.emptySubtitle}>
                        Switch to the Upload tab to add PDFs and documents for offline access.
                      </Text>
                    </View>
                  ) : (
                    <FlatList
                      data={filteredCatalog}
                      keyExtractor={(item) => item.id}
                      contentContainerStyle={styles.fileListPad}
                      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                      renderItem={({ item }) => (
                        <View style={styles.fileItemRow}>
                          <View style={styles.fileIconSquare}>
                            <FileText size={22} color="#00D2FF" />
                          </View>
                          <View style={styles.fileDetails}>
                            <Text style={styles.fileNameText} numberOfLines={1}>
                              {item.name}
                            </Text>
                            <View style={styles.fileMetaPillRow}>
                              <View style={styles.folderBadge}>
                                <Text style={styles.folderBadgeText}>{item.folder}</Text>
                              </View>
                              <Text style={styles.deptBadgeText}>{item.department.split(' ')[0]}</Text>
                            </View>
                            <Text style={styles.fileSizeText}>
                              {(item.sizeBytes / (1024 * 1024)).toFixed(2)} MB • {new Date(item.uploadedAt).toLocaleDateString()}
                            </Text>
                          </View>
                          <TouchableOpacity
                            style={styles.trashBtn}
                            onPress={() => handleDelete(item)}
                            accessibilityLabel="Delete File"
                          >
                            <Trash2 size={17} color="#EF4444" />
                          </TouchableOpacity>
                        </View>
                      )}
                      ListFooterComponent={() => (
                        <TouchableOpacity style={styles.refreshListBtn} onPress={refreshCatalog}>
                          <RefreshCw size={14} color="#64748B" />
                          <Text style={styles.refreshListText}>Reload Catalog</Text>
                        </TouchableOpacity>
                      )}
                    />
                  )}
                </View>
              )}
            </View>
          )}

          {/* Department Selection Modal */}
          <Modal
            visible={showDeptPicker}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setShowDeptPicker(false)}
          >
            <View style={styles.modalBackdropCenter}>
              <View style={styles.modalCardFrame}>
                <View style={styles.modalHead}>
                  <Text style={styles.modalHeadTitle}>Select Academic Department</Text>
                  <TouchableOpacity onPress={() => setShowDeptPicker(false)}>
                    <X size={18} color="#94A3B8" />
                  </TouchableOpacity>
                </View>
                <ScrollView style={{ maxHeight: SCREEN_HEIGHT * 0.55 }}>
                  {DEPARTMENT_OPTIONS.map((opt) => {
                    const isSel = department === opt;
                    return (
                      <TouchableOpacity
                        key={opt}
                        style={[styles.modalOptionRow, isSel && styles.modalOptionRowActive]}
                        onPress={() => {
                          setDepartment(opt);
                          setShowDeptPicker(false);
                        }}
                      >
                        <Text style={[styles.modalOptionText, isSel && styles.modalOptionTextActive]}>
                          {opt}
                        </Text>
                        {isSel && <CheckCircle size={16} color="#00D2FF" />}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>
            </View>
          </Modal>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeRoot: {
    flex: 1,
    backgroundColor: '#040A1E',
  },
  container: {
    flex: 1,
    backgroundColor: '#040A1E',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: '#07122C',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shieldBadgeSmall: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  topBarSubtitle: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topIconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Login
  loginScrollContent: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: SCREEN_HEIGHT * 0.75,
  },
  loginBox: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'rgba(15, 27, 60, 0.95)',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.25)',
  },
  loginHeaderCenter: {
    alignItems: 'center',
    marginBottom: 20,
  },
  loginCrownGlow: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 215, 0, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 215, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  loginDesc: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  errorAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    borderRadius: 10,
    padding: 10,
    gap: 8,
    marginBottom: 14,
  },
  errorAlertText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#CBD5E1',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    gap: 8,
  },
  textInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    padding: 0,
  },
  eyeToggle: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  eyeToggleText: {
    color: '#00D2FF',
    fontSize: 11,
    fontWeight: '700',
  },
  primaryAuthBtn: {
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 16,
  },
  primaryAuthGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  primaryAuthBtnText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  credentialsHint: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#FFD700',
  },
  credHintTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFD700',
    marginBottom: 4,
  },
  credHintBody: {
    fontSize: 11,
    color: '#94A3B8',
  },
  credBold: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // Main Admin Layout
  mainAdminContainer: {
    flex: 1,
  },
  tabSwitchContainer: {
    flexDirection: 'row',
    backgroundColor: '#07122C',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
  },
  switchTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  switchTabActive: {
    borderBottomColor: '#FFD700',
  },
  switchTabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  switchTabTextActive: {
    color: '#FFD700',
  },

  // Upload Tab
  scrollContentInFrame: {
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
  },
  cardSection: {
    backgroundColor: 'rgba(15, 27, 60, 0.85)',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 14,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  sectionHelper: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 10,
    lineHeight: 16,
  },
  selectorPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  selectorPillValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#00D2FF',
    flex: 1,
    marginRight: 10,
  },
  folderPillsRow: {
    gap: 8,
    paddingBottom: 12,
  },
  folderChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.25)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 5,
  },
  folderChipActive: {
    backgroundColor: '#FFD700',
    borderColor: '#FFD700',
  },
  folderChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
  },
  folderChipTextActive: {
    color: '#1E1B4B',
  },
  modeToggleRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  modeToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 10,
  },
  modeToggleBtnActive: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderColor: '#FFD700',
  },
  modeToggleTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#E2E8F0',
  },
  modeToggleTitleActive: {
    color: '#FFD700',
  },
  modeToggleSub: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 2,
  },
  modeToggleSubActive: {
    color: '#CBD5E1',
  },
  uploadActionBtn: {
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 6,
  },
  uploadActionGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  uploadActionText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  successBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    borderRadius: 10,
    padding: 10,
    gap: 8,
    marginTop: 12,
  },
  successBoxText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
    lineHeight: 16,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    borderRadius: 10,
    padding: 10,
    gap: 8,
    marginTop: 12,
  },
  errorBoxText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
  },
  viewExistingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  viewExistingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00D2FF',
  },

  // Files Tab
  filesTabContainer: {
    flex: 1,
  },
  filterScrollTrack: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  filterTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  filterTagActive: {
    backgroundColor: 'rgba(0, 210, 255, 0.2)',
    borderColor: '#00D2FF',
  },
  filterTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },
  filterTagTextActive: {
    color: '#00D2FF',
  },
  fileListPad: {
    padding: 16,
    paddingBottom: 30,
  },
  fileItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 27, 60, 0.9)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.18)',
  },
  fileIconSquare: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  fileDetails: {
    flex: 1,
  },
  fileNameText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  fileMetaPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  folderBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  folderBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FFD700',
  },
  deptBadgeText: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
  },
  fileSizeText: {
    fontSize: 10,
    color: '#475569',
  },
  trashBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  refreshListBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 6,
  },
  refreshListText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  centeredFeedback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  feedbackText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 10,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#CBD5E1',
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 11,
    color: '#475569',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 16,
    maxWidth: 260,
  },

  // Modal Picker
  modalBackdropCenter: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCardFrame: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#07122C',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
    overflow: 'hidden',
  },
  modalHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  modalHeadTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  modalOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.04)',
  },
  modalOptionRowActive: {
    backgroundColor: 'rgba(0, 210, 255, 0.12)',
  },
  modalOptionText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalOptionTextActive: {
    color: '#00D2FF',
    fontWeight: '700',
  },
});
