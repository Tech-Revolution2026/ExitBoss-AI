import { DocumentItem } from '../types';

export interface DepartmentLibraryDoc extends DocumentItem {
  departmentCode: string;
  departmentName: string;
  courseTitle: string;
  description: string;
  chapters: {
    number: number;
    title: string;
    pageStart: number;
    pageEnd: number;
    summary: string;
  }[];
  contentSnippet: string;
}

export const DEPARTMENT_PDF_LIBRARY: DepartmentLibraryDoc[] = [
  // --- Information Technology (IT) - Default National Curriculum & Uploaded Modules ---
  {
    id: 'it-doc-java-adv',
    title: 'Advanced Programming in Java — Exit Exam Tutorial',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-2041',
    courseTitle: 'Advanced Programming in Java',
    pageCount: 65,
    fileSize: '5.8 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Comprehensive MoE guide covering Multithreading, Concurrency, Java Swing GUI, Sockets/Network Programming, and JDBC Database Connectivity with real exit exam review questions.',
    chapters: [
      { number: 1, title: 'Overview of Core Java & OOP Principles', pageStart: 1, pageEnd: 12, summary: 'Polymorphism, Abstract classes, Interfaces, and Exception hierarchy.' },
      { number: 2, title: 'Multithreading & Concurrency in Java', pageStart: 13, pageEnd: 26, summary: 'Extending Thread vs implementing Runnable, synchronized blocks, wait/notify, and thread life cycle states.' },
      { number: 3, title: 'Graphical User Interface (GUI) with Swing', pageStart: 27, pageEnd: 40, summary: 'JFrame, JPanel, Layout Managers (Flow, Border, Grid), and Event Delegation model with ActionListeners.' },
      { number: 4, title: 'Java Network Programming (Socket API)', pageStart: 41, pageEnd: 52, summary: 'TCP ServerSocket & Socket, UDP DatagramSocket, IP addressing, and client-server stream communication.' },
      { number: 5, title: 'Java Database Connectivity (JDBC)', pageStart: 53, pageEnd: 65, summary: 'JDBC Drivers, Connection, Statement vs PreparedStatement, ResultSet navigation, and transaction commits.' },
    ],
    contentSnippet: `Chapter 2: Multithreading & Synchronization in Java
A thread is a lightweight subprocess that shares memory with other threads. 
Key methods:
- start(): Allocates system resources and schedules run().
- sleep(long millis): Pauses execution without releasing locks.
- wait() and notify(): Must be called inside synchronized context to coordinate thread intercommunication.
Critical Exit Exam Question: Why prefer implementing Runnable over extending Thread?
Answer: Java supports single class inheritance; implementing Runnable allows extending another base class while remaining thread-capable.`,
  },
  {
    id: 'it-doc-datacomm',
    title: 'Data Communication & Computer Networks Manual',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-2102',
    courseTitle: 'Data Communication & Computer Networks',
    pageCount: 88,
    fileSize: '7.4 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Arba Minch University Faculty of Computing manual by Basha K. Covering OSI 7-layer vs TCP/IP models, Transmission media, IP Subnetting & CIDR, Network Devices, and Network Security.',
    chapters: [
      { number: 1, title: 'Basics of Data Communication', pageStart: 1, pageEnd: 10, summary: 'Simplex, Half-Duplex, Full-Duplex, Analog vs Digital transmission, and Bandwidth.' },
      { number: 2, title: 'Computer Networks Overview & Topologies', pageStart: 11, pageEnd: 20, summary: 'LAN, MAN, WAN, PAN, and topologies: Star, Mesh, Bus, Ring, Hybrid.' },
      { number: 3, title: 'Transmission Media (Guided & Unguided)', pageStart: 21, pageEnd: 32, summary: 'Twisted Pair (UTP/STP Cat5e/6), Coaxial, Fiber Optics (SMF/MMF), and Wireless propagation.' },
      { number: 4, title: 'Layered Network Models (OSI vs TCP/IP)', pageStart: 33, pageEnd: 48, summary: 'Encapsulation/Decapsulation, PDUs: Frame, Packet, Segment, and protocol mapping.' },
      { number: 5, title: 'Network Interconnection Components', pageStart: 49, pageEnd: 58, summary: 'Hubs, Switches (Layer 2 MAC tables), Routers (Layer 3 Routing tables), Gateways.' },
      { number: 6, title: 'Internet Addressing & Subnetting (VLSM)', pageStart: 59, pageEnd: 74, summary: 'IPv4 Classes A/B/C, Subnet masks, Subnetting formulas (2^s subnets, 2^h - 2 hosts), and CIDR notation.' },
      { number: 7, title: 'LAN & WAN Technologies', pageStart: 75, pageEnd: 82, summary: 'Ethernet CSMA/CD, ARP protocol, NAT/PAT translation, and WAN protocols.' },
      { number: 8, title: 'Network Security Fundamentals', pageStart: 83, pageEnd: 88, summary: 'Firewalls, Packet Filtering, Symmetric vs Asymmetric crypto, and DOS/DDoS mitigation.' },
    ],
    contentSnippet: `Chapter 6: Subnetting & IP Address Calculations
Given IP: 192.168.10.0/27
1. Subnet mask: 255.255.255.224 (/27 means 27 network bits, leaving 5 host bits).
2. Number of subnets: 2^(27-24) = 2^3 = 8 subnets.
3. Usable hosts per subnet: 2^5 - 2 = 30 hosts.
4. Block size = 256 - 224 = 32.
Subnet 1: Network ID: 192.168.10.0, Usable: .1 - .30, Broadcast: 192.168.10.31.`,
  },
  {
    id: 'it-doc-adbms',
    title: 'Advanced Database Management Systems (ADBMS) Exit Module',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-3012',
    courseTitle: 'Advanced Database Management Systems',
    pageCount: 72,
    fileSize: '6.5 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'High-Yield Summaries',
    description: 'Exit exam module prepared by Seada Y. Covering Query Optimization, ACID Properties, Concurrency Control (2PL, Timestamp), Database Recovery (WAL, Checkpoints), and DDBMS.',
    chapters: [
      { number: 1, title: 'Query Processing and Optimization', pageStart: 1, pageEnd: 15, summary: 'Steps in query processing: Parsing, Translation, Optimization, Evaluation. Relational algebra equivalences and cost estimation.' },
      { number: 2, title: 'Transaction Concepts & Concurrency Control', pageStart: 16, pageEnd: 32, summary: 'ACID properties, Serializability (Conflict vs View), Two-Phase Locking (Strict 2PL), and Deadlock handling (Wait-Die, Wound-Wait).' },
      { number: 3, title: 'Database Recovery Techniques', pageStart: 33, pageEnd: 46, summary: 'Write-Ahead Logging (WAL), Deferred vs Immediate update, Checkpoints, and Shadow Paging.' },
      { number: 4, title: 'Database Security & Authorization', pageStart: 47, pageEnd: 58, summary: 'Discretionary Access Control (GRANT/REVOKE), Mandatory Access Control (Bell-LaPadula), and SQL Injection prevention.' },
      { number: 5, title: 'Distributed Database Management Systems (DDBMS)', pageStart: 59, pageEnd: 72, summary: 'Horizontal vs Vertical Fragmentation, Replication, Two-Phase Commit (2PC) protocol, and CAP theorem.' },
    ],
    contentSnippet: `Chapter 2: Concurrency Control & Two-Phase Locking (2PL)
- Growing Phase: Transaction may obtain locks, but cannot release any lock.
- Shrinking Phase: Transaction may release locks, but cannot acquire new locks.
Theorem: Any schedule following 2PL protocol guarantees Conflict Serializability.
Strict 2PL: All Exclusive locks must be held until COMMIT/ABORT to prevent Cascading Rollbacks.`,
  },
  {
    id: 'it-doc-itpm',
    title: 'Information Technology Project Management (ITPM) Guide',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-4112',
    courseTitle: 'Information Technology Project Management',
    pageCount: 94,
    fileSize: '8.1 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Curriculum module by Natnael Tefera (MSc). Complete coverage of PMBOK 10 Knowledge Areas, Triple Constraints (Scope, Time, Cost), WBS, PERT/CPM Critical Path, EVM, and Agile/Scrum.',
    chapters: [
      { number: 1, title: 'Introduction to IT Project Management', pageStart: 1, pageEnd: 12, summary: 'Projects vs Operations, Project Life Cycle, Triple Constraint, Stakeholder management.' },
      { number: 2, title: 'Project Integration & Scope Management', pageStart: 13, pageEnd: 24, summary: 'Project Charter, Scope Statement, and Work Breakdown Structure (WBS) decomposition.' },
      { number: 3, title: 'Project Time & Schedule Management', pageStart: 25, pageEnd: 40, summary: 'Activity sequencing, Network diagrams (AOA/AON), CPM (Critical Path Method), and PERT formula: (O + 4M + P)/6.' },
      { number: 4, title: 'Project Cost Management & Earned Value (EVM)', pageStart: 41, pageEnd: 54, summary: 'Cost estimation, Budget baseline, EVM calculations: CV = EV - AC, SV = EV - PV, CPI = EV / AC, SPI = EV / PV.' },
      { number: 5, title: 'Quality, HR & Communications Management', pageStart: 55, pageEnd: 68, summary: 'Quality assurance, RACI matrix, Communication channels formula: n(n-1)/2.' },
      { number: 6, title: 'Project Risk & Procurement Management', pageStart: 69, pageEnd: 82, summary: 'Qualitative & Quantitative Risk analysis, Risk Response strategies (Avoid, Mitigate, Transfer, Accept), Contracts (FFP, CPFF).' },
      { number: 7, title: 'Project Process Groups & Agile/Scrum Framework', pageStart: 83, pageEnd: 94, summary: 'Initiating, Planning, Executing, Monitoring/Controlling, Closing, and Scrum Sprints.' },
    ],
    contentSnippet: `Chapter 3 & 4: Critical Path & Earned Value Management Formulas
1. PERT Expected Duration: Te = (Optimistic + 4*Most_Likely + Pessimistic) / 6.
2. Critical Path: The sequence of dependent tasks that has ZERO slack (float). Any delay on critical path directly delays project completion.
3. Cost Variance (CV) = EV - AC (Positive is good, under budget).
4. Cost Performance Index (CPI) = EV / AC (> 1.0 means project is performing better than budget).`,
  },
  {
    id: 'it-doc-ip2',
    title: 'Internet Programming II — Server-Side PHP & MySQL',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-3093',
    courseTitle: 'Internet Programming II',
    pageCount: 62,
    fileSize: '5.2 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Lecture module by Chala Simon. Covers Server-side scripting in PHP, Superglobals ($_POST, $_GET, $_SESSION), State Management, MySQL Database Integration (PDO), and Web Security.',
    chapters: [
      { number: 1, title: 'Introduction to Server-Side Scripting & PHP Basics', pageStart: 1, pageEnd: 12, summary: 'Client-server architecture, Apache HTTP server, PHP syntax, variables, and data types.' },
      { number: 2, title: 'PHP Form Handling & Validation', pageStart: 13, pageEnd: 24, summary: 'GET vs POST methods, sanitizing input with htmlspecialchars(), and regular expressions.' },
      { number: 3, title: 'State Management: Sessions and Cookies', pageStart: 25, pageEnd: 36, summary: 'setcookie(), session_start(), $_SESSION array, and protecting against Session Hijacking.' },
      { number: 4, title: 'Database Connectivity with PHP & MySQL', pageStart: 37, pageEnd: 50, summary: 'mysqli vs PDO, executing prepared statements, SQL injection defense, and CRUD operations.' },
      { number: 5, title: 'Exit Exam Review & Practice Questions', pageStart: 51, pageEnd: 62, summary: 'Sample questions with detailed solutions on PHP superglobals, DB transactions, and security.' },
    ],
    contentSnippet: `Chapter 4: Secure Database Operations using PHP PDO
Why use PDO with Prepared Statements?
It separates the SQL query logic from user-supplied data:
$stmt = $pdo->prepare('SELECT id, username FROM users WHERE email = :email');
$stmt->execute(['email' => $userEmail]);
$user = $stmt->fetch();
This renders SQL Injection attacks mathematically impossible because input parameters are never evaluated as executable SQL code.`,
  },
  {
    id: 'it-doc-mad',
    title: 'Mobile Application Development (Android) Guide',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-4081',
    courseTitle: 'Mobile Application Development',
    pageCount: 84,
    fileSize: '7.8 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Course module by Mr. Bikila A. Android OS architecture, Activity Lifecycle, Intents, UI Layouts & Resources, Fragments, Background Services, Broadcast Receivers, and SQLite.',
    chapters: [
      { number: 1, title: 'Android Architecture & Development Environment', pageStart: 1, pageEnd: 14, summary: 'Linux Kernel, HAL, ART/Dalvik runtime, Native libraries, and Android Application Framework.' },
      { number: 2, title: 'Activity Lifecycle & State Management', pageStart: 15, pageEnd: 28, summary: 'onCreate(), onStart(), onResume(), onPause(), onStop(), onDestroy(), and saving instance state.' },
      { number: 3, title: 'Intents, Intents Filters & Activities Navigation', pageStart: 29, pageEnd: 42, summary: 'Explicit vs Implicit Intents, passing bundles, and startActivityForResult.' },
      { number: 4, title: 'User Interface Layouts, Views & Event Handling', pageStart: 43, pageEnd: 56, summary: 'ConstraintLayout, LinearLayout, RecyclerView, Adapters, and XML resource files.' },
      { number: 5, title: 'Android Services, Broadcast Receivers & Storage', pageStart: 57, pageEnd: 70, summary: 'Foreground vs Background services, IntentService, dynamic broadcast receivers, and SQLite / Room.' },
      { number: 6, title: 'Exit Exam Past Questions & Exercises', pageStart: 71, pageEnd: 84, summary: 'Model questions on activity lifecycle transitions, intent resolution, and offline data sync.' },
    ],
    contentSnippet: `Chapter 2: Android Activity Lifecycle
The Activity Lifecycle transitions through seven callback methods:
1. onCreate(): Called when activity is first created. Setup UI views and bind data.
2. onStart(): Activity becomes visible to user.
3. onResume(): Activity is in the foreground and has focus (interactive).
4. onPause(): Activity loses focus but remains partially visible (e.g. dialog popup).
5. onStop(): Activity is no longer visible.
6. onDestroy(): Final call before system terminates the process.
Rule: Always release camera or heavy sensors in onPause()/onStop() to conserve battery.`,
  },
  {
    id: 'it-doc-sad',
    title: 'System Analysis and Design (SAD) Course Module',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'Tec-3061',
    courseTitle: 'System Analysis and Design',
    pageCount: 78,
    fileSize: '6.9 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Module by Mr. Yilikal Binalf. Covers SDLC Models (Waterfall, Prototyping, Spiral, Agile), Feasibility Analysis, Requirements Gathering, Use Case & DFD Modeling, and System Architecture.',
    chapters: [
      { number: 1, title: 'Introduction to Systems & SDLC Methodologies', pageStart: 1, pageEnd: 16, summary: 'System concepts, characteristics, Waterfall model, Prototyping, and Spiral model risk management.' },
      { number: 2, title: 'Project Identification, Selection & Feasibility Analysis', pageStart: 17, pageEnd: 30, summary: 'Technical, Economic (ROI, NPV, Break-even), Operational, and Legal feasibility.' },
      { number: 3, title: 'Requirements Elicitation & Analysis Techniques', pageStart: 31, pageEnd: 44, summary: 'Interviews, Questionnaires, Observation, and Joint Application Development (JAD) sessions.' },
      { number: 4, title: 'Process & Data Modeling (DFD and ERD)', pageStart: 45, pageEnd: 60, summary: 'Context diagrams, Level-0 and Level-1 DFDs, Gane-Sarson symbols, and Data Dictionaries.' },
      { number: 5, title: 'Object-Oriented Analysis & System Design', pageStart: 61, pageEnd: 70, summary: 'UML Use Case diagrams, Class diagrams, Sequence diagrams, and User Interface design principles.' },
      { number: 6, title: 'System Implementation, Testing & Maintenance', pageStart: 71, pageEnd: 78, summary: 'Direct, Parallel, Phased, and Pilot conversion strategies; Unit, Integration, and Acceptance testing.' },
    ],
    contentSnippet: `Chapter 6: System Conversion Strategies
When transitioning from a legacy system to a new automated system, organizations select one of four strategies:
1. Parallel Conversion: Old and new systems run simultaneously until accuracy is proven (safest, but highest cost).
2. Direct Conversion (Plunge): Immediate cutover to new system (riskiest, but lowest cost).
3. Pilot Conversion: New system introduced in one branch/department before company-wide deployment.
4. Phased Conversion: Modular gradual rollout in stages across the enterprise.`,
  },
  {
    id: 'it-doc-netdev',
    title: 'Network Device & Configuration Manual',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-4114',
    courseTitle: 'Network Device & Configuration',
    pageCount: 76,
    fileSize: '7.1 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Past National Papers',
    description: 'Hands-on configuration manual for Cisco IOS CLI, VLANs, 802.1Q Trunking, Spanning Tree Protocol (STP), Inter-VLAN Routing, DHCP, NAT, and Access Control Lists (ACLs).',
    chapters: [
      { number: 1, title: 'Cisco IOS CLI Navigation & Initial Setup', pageStart: 1, pageEnd: 14, summary: 'User EXEC, Privileged EXEC, Global Config modes, passwords, SSH, and banner configuration.' },
      { number: 2, title: 'VLANs and 802.1Q Trunking Configuration', pageStart: 15, pageEnd: 28, summary: 'Creating VLANs, assigning switchports, VLAN Trunking Protocol (VTP), and DTP negotiation.' },
      { number: 3, title: 'Spanning Tree Protocol (STP) & Loop Prevention', pageStart: 29, pageEnd: 42, summary: 'Root bridge election, Port roles (Root, Designated, Blocking), and Rapid STP (802.1w).' },
      { number: 4, title: 'Inter-VLAN Routing (Router-on-a-Stick)', pageStart: 43, pageEnd: 54, summary: 'Sub-interfaces, encapsulation dot1Q, and Layer 3 Switch SVIs (Switch Virtual Interfaces).' },
      { number: 5, title: 'DHCP, NAT & Network Address Translation', pageStart: 55, pageEnd: 66, summary: 'Cisco IOS DHCP server pools, Static NAT, Dynamic NAT, and PAT (Port Address Translation / NAT Overload).' },
      { number: 6, title: 'Access Control Lists (Standard & Extended ACLs)', pageStart: 67, pageEnd: 76, summary: 'Standard ACL (1-99) placed close to destination, Extended ACL (100-199) placed close to source.' },
    ],
    contentSnippet: `Chapter 6: Access Control Lists (ACL) Placement Rule:
- Standard ACLs: Check ONLY source IP address. Rule: Place as close to the DESTINATION as possible to avoid inadvertently blocking traffic to other valid destinations.
- Extended ACLs: Check source IP, destination IP, protocol (TCP/UDP), and port numbers. Rule: Place as close to the SOURCE as possible to eliminate unwanted traffic before it consumes network bandwidth.
Remember the implicit 'deny any' at the end of every Cisco ACL!`,
  },
  {
    id: 'it-doc-db-admin',
    title: 'Fundamentals of Database Administration (DBA)',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-2022',
    courseTitle: 'Database Administration',
    pageCount: 70,
    fileSize: '6.4 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Comprehensive guide by Amin Tuni (Asst. Professor). ANSI-SPARC 3-tier architecture, Relational Data Model, B-Tree Indexing, Normalization (1NF through BCNF), and Backup/Recovery.',
    chapters: [
      { number: 1, title: 'Database Concepts & ANSI-SPARC Architecture', pageStart: 1, pageEnd: 15, summary: 'External, Conceptual, and Internal levels; Physical and Logical Data Independence.' },
      { number: 2, title: 'Relational Model, Keys & Integrity Constraints', pageStart: 16, pageEnd: 28, summary: 'Superkey, Candidate key, Primary key, Foreign key, Entity and Referential integrity.' },
      { number: 3, title: 'File Organization, B-Trees & Hash Indexing', pageStart: 29, pageEnd: 42, summary: 'Sequential, Heap, Clustered vs Non-clustered indexing, and B+ Tree node operations.' },
      { number: 4, title: 'Relational Schema Normalization (1NF to BCNF)', pageStart: 43, pageEnd: 56, summary: 'Functional dependencies, Partial dependency removal (2NF), Transitive dependency removal (3NF), BCNF criteria.' },
      { number: 5, title: 'DBA Administration, Backups & Security', pageStart: 57, pageEnd: 70, summary: 'Cold vs Hot backups, Differential and Incremental backups, Point-in-time recovery, and Role-Based Access Control.' },
    ],
    contentSnippet: `Chapter 4: The Golden Rules of Normalization
1. First Normal Form (1NF): All attributes must be atomic; no multi-valued attributes or repeating groups.
2. Second Normal Form (2NF): Must be in 1NF AND have NO partial functional dependencies (every non-key attribute must be fully functionally dependent on the entire primary key).
3. Third Normal Form (3NF): Must be in 2NF AND have NO transitive dependencies (non-key attribute depends on another non-key attribute).
4. Boyce-Codd (BCNF): For every functional dependency X -> Y, X MUST be a superkey.`,
  },
  {
    id: 'it-doc-oop',
    title: 'Object-Oriented Programming (OOP) in C++ / Java',
    departmentCode: 'IT',
    departmentName: 'Information Technology',
    courseCode: 'ITec-1052',
    courseTitle: 'Object Oriented Programming',
    pageCount: 64,
    fileSize: '5.9 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'High-Yield Summaries',
    description: 'Module by Behayilu Metiku. Master the 4 pillars of OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism, plus Constructor overloading, Virtual functions, and Templates.',
    chapters: [
      { number: 1, title: 'The Core OOP Paradigm & Abstraction', pageStart: 1, pageEnd: 14, summary: 'Procedural vs Object-Oriented design, Classes, Objects, and Access specifiers (Public, Private, Protected).' },
      { number: 2, title: 'Encapsulation & Constructors/Destructors', pageStart: 15, pageEnd: 26, summary: 'Getters/Setters, Default and Parameterized constructors, Copy constructors, and memory deallocation.' },
      { number: 3, title: 'Inheritance & Reusability', pageStart: 27, pageEnd: 40, summary: 'Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance; avoiding the Diamond Problem.' },
      { number: 4, title: 'Polymorphism (Compile-time & Run-time)', pageStart: 41, pageEnd: 54, summary: 'Method overloading, Operator overloading, Virtual functions, and Dynamic method dispatch.' },
      { number: 5, title: 'National Exit Exam OOP Questions & Code Tracing', pageStart: 55, pageEnd: 64, summary: 'High-frequency tracing problems testing inheritance order, polymorphism output, and exception handling.' },
    ],
    contentSnippet: `Chapter 4: Polymorphism & Dynamic Binding
In OOP, Polymorphism means 'many forms'.
- Compile-time (Static): Method Overloading (same name, different signature) and Operator Overloading.
- Run-time (Dynamic): Method Overriding using Virtual Functions (vtable/vptr in C++, standard dynamic dispatch in Java).
Critical Exam Question: If a base class pointer points to a derived class object, calling a non-virtual method invokes the BASE class version, while calling a VIRTUAL method invokes the DERIVED class version!`,
  },

  // --- Software Engineering (SE) ---
  {
    id: 'se-doc-1',
    title: 'Software Quality Assurance & Testing Handbook',
    departmentCode: 'SE',
    departmentName: 'Software Engineering',
    courseCode: 'SE-3042',
    courseTitle: 'Software Quality Assurance & Testing',
    pageCount: 44,
    fileSize: '3.9 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Black-box and white-box test design, cyclomatic complexity calculations, equivalence partitioning, boundary value analysis, and CI/CD pipelines.',
    chapters: [
      { number: 1, title: 'Testing Principles & V-Model', pageStart: 1, pageEnd: 12, summary: 'Verification vs Validation throughout the SDLC.' },
      { number: 2, title: 'White-Box Testing & Basis Path Coverage', pageStart: 13, pageEnd: 28, summary: 'Control Flow Graphs (CFG) and McCabe Cyclomatic Complexity: V(G) = E - N + 2P.' },
      { number: 3, title: 'Automated Test Suites & Integration', pageStart: 29, pageEnd: 44, summary: 'Unit test mocks, stubs, and regression testing.' },
    ],
    contentSnippet: `Chapter 2: McCabe Cyclomatic Complexity
Cyclomatic complexity V(G) defines the number of linearly independent paths through program source code.
Calculated as: V(G) = E - N + 2P, where E = number of edges, N = number of nodes, and P = number of connected components.`,
  },
  {
    id: 'se-doc-2',
    title: 'Software Architecture & Design Patterns (Gang of Four)',
    departmentCode: 'SE',
    departmentName: 'Software Engineering',
    courseCode: 'SE-4022',
    courseTitle: 'Software Architecture & Design Patterns',
    pageCount: 78,
    fileSize: '7.1 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'High-Yield Summaries',
    description: 'Creational, Structural, and Behavioral patterns (Singleton, Factory, Observer, Strategy) and microservices architecture.',
    chapters: [
      { number: 1, title: 'Architectural Styles & SOLID Principles', pageStart: 1, pageEnd: 25, summary: 'Single responsibility, Open-closed, Liskov, Interface segregation, Dependency inversion.' },
      { number: 2, title: 'Creational & Structural Patterns', pageStart: 26, pageEnd: 55, summary: 'Factory method, Abstract factory, Adapter, Decorator, Facade.' },
      { number: 3, title: 'Behavioral Patterns & Event-Driven Systems', pageStart: 56, pageEnd: 78, summary: 'Observer, Strategy, Command patterns.' },
    ],
    contentSnippet: `SOLID Design Principles:
- Single Responsibility: A class should have one, and only one, reason to change.
- Dependency Inversion: High-level modules should not depend on low-level modules; both should depend on abstractions.`,
  },

  // --- Computer Science (CoSc) ---
  {
    id: 'cs-doc-ai-full',
    title: 'Artificial Intelligence & Machine Learning (CoSc3112) Full Course',
    departmentCode: 'CoSc',
    departmentName: 'Computer Science',
    courseCode: 'CoSc-3112',
    courseTitle: 'Introduction to Artificial Intelligence',
    pageCount: 535,
    fileSize: '14.8 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Complete National Curriculum AI Module by Achenef Behulu (College of Informatics, UoG). Covers Rational Agents (PEAS), Problem Solving by Searching (Uninformed & Informed A*), Knowledge Representation (Propositional/First-Order Logic), Machine Learning (Supervised, Unsupervised, ANN & Backpropagation), and Natural Language Processing (NLP/NLU/NLG).',
    chapters: [
      { number: 1, title: 'Introduction & Foundations of Artificial Intelligence', pageStart: 1, pageEnd: 46, summary: 'Definitions of AI, Turing Test, Thinking vs Acting Humanly/Rationally, AI foundations & historic milestones.' },
      { number: 2, title: 'Intelligent & Rational Agents Architecture', pageStart: 47, pageEnd: 94, summary: 'Agent-Environment interaction, PEAS model (Performance, Environment, Actuators, Sensors), Simple Reflex, Goal-based, Utility-based, and Learning Agents.' },
      { number: 3, title: 'Problem Solving & State-Space Search Algorithms', pageStart: 95, pageEnd: 231, summary: 'Toy vs Real-world problems, Uninformed Search (BFS, DFS, Uniform Cost, DLS, IDS), Informed/Heuristic Search (Greedy Best-First, A* admissible heuristics), and Constraint Satisfaction.' },
      { number: 4, title: 'Knowledge Representation, Reasoning & Logic', pageStart: 232, pageEnd: 353, summary: 'Knowledge-Based Agents (KB), Propositional Logic, Entailment, Inference Rules (Modus Ponens, Resolution), Horn Clauses, and First-Order Predicate Logic (FOL).' },
      { number: 5, title: 'Overview of Machine Learning & Neural Networks (ANN)', pageStart: 354, pageEnd: 482, summary: 'Inductive Learning, Supervised vs Unsupervised, Decision Trees, Perceptron model, Artificial Neural Networks (ANN), Multi-layer Perceptron, Backpropagation, and Naive Bayes.' },
      { number: 6, title: 'Natural Language Processing (NLP) & Linguistics', pageStart: 483, pageEnd: 535, summary: 'Phonology, Morphology, Syntax, Semantics, Pragmatics, NLP Pipeline (Tokenization, POS tagging, Parsing), NLU vs NLG, and sentiment analysis.' },
    ],
    contentSnippet: `Chapter 3 & 5: Heuristic Search & Artificial Neural Networks
1. A* Search Optimality Condition:
   f(n) = g(n) + h(n), where:
   - g(n) = exact path cost from start node to node n.
   - h(n) = estimated heuristic cost from n to goal.
   Theorem: A* is guaranteed to be optimal and complete if h(n) is ADMISSIBLE (never overestimates the true cost to reach the goal).
2. Perceptron Learning Rule:
   Weights are updated according to: W_new = W_old + α * (Target - Output) * Input, where α is the learning rate.
3. Natural Language Processing (NLP):
   NLU (Understanding) breaks text down into semantic representation; NLG (Generation) synthesizes text from internal knowledge structures.`,
  },
  {
    id: 'cs-doc-ai-agents',
    title: 'Intelligent Agents & PEAS Environment Blueprint',
    departmentCode: 'CoSc',
    departmentName: 'Computer Science',
    courseCode: 'CoSc-3112',
    courseTitle: 'Introduction to Artificial Intelligence',
    pageCount: 48,
    fileSize: '1.2 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'High-Yield Summaries',
    description: 'Detailed analysis of Rational Agents, Environment types (Observable, Deterministic, Episodic, Static, Discrete, Single-Agent), and Agent Program architectures.',
    chapters: [
      { number: 1, title: 'Agent & Rationality Definitions', pageStart: 1, pageEnd: 15, summary: 'Percept sequences, Actions, Mapping f: P* -> A, and Expected Performance maximization.' },
      { number: 2, title: 'Specifying the Task Environment (PEAS)', pageStart: 16, pageEnd: 32, summary: 'Automated taxi driver PEAS breakdown, medical diagnosis system, vacuum cleaner world.' },
      { number: 3, title: 'Environment Characteristics & Agent Types', pageStart: 33, pageEnd: 48, summary: 'Fully vs Partially Observable, Deterministic vs Stochastic, Episodic vs Sequential, and Multi-Agent interactions.' },
    ],
    contentSnippet: `Chapter 2: PEAS Formulation for Autonomous Agents
To design a rational agent, formalize its PEAS elements:
- Performance Measure: Safety, destination arrival time, legal compliance, passenger comfort, fuel efficiency.
- Environment: Ethiopian roads, vehicular traffic, pedestrians, variable weather conditions.
- Actuators: Steering mechanism, accelerator, brakes, horn, signaling lights.
- Sensors: Front/Rear Cameras, Sonar, LiDAR, GPS, Speedometer, Accelerometer.`,
  },
  {
    id: 'cs-doc-ai-search',
    title: 'Search Strategies: Uninformed, Heuristic A* & Adversarial Search',
    departmentCode: 'CoSc',
    departmentName: 'Computer Science',
    courseCode: 'CoSc-3112',
    courseTitle: 'Introduction to Artificial Intelligence',
    pageCount: 137,
    fileSize: '3.1 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Past National Papers',
    description: 'Comprehensive problem-solving search guide: State-space formulation, BFS, DFS, Uniform Cost Search (UCS), A* optimality proofs, and Minimax game trees with Alpha-Beta pruning.',
    chapters: [
      { number: 1, title: 'Well-Defined Problem Formulation', pageStart: 1, pageEnd: 30, summary: 'Initial state, Actions, Transition model, Goal test, and Path cost function.' },
      { number: 2, title: 'Uninformed Search Algorithms Comparison', pageStart: 31, pageEnd: 75, summary: 'Completeness, Time complexity, Space complexity, and Optimality of BFS, DFS, DLS, and IDS.' },
      { number: 3, title: 'Informed (Heuristic) Search & A* Search', pageStart: 76, pageEnd: 110, summary: 'Greedy Best-First search, A* evaluation function f(n)=g(n)+h(n), Manhattan distance vs Euclidean distance heuristics.' },
      { number: 4, title: 'Adversarial Search & Game Playing', pageStart: 111, pageEnd: 137, summary: 'Zero-sum games, Minimax algorithm, Alpha-Beta pruning cutoff conditions (Alpha >= Beta).' },
    ],
    contentSnippet: `Search Algorithm Complexity Matrix (Crucial for Exit Exam):
1. Breadth-First Search (BFS): Complete (Yes, if b is finite), Time: O(b^d), Space: O(b^d), Optimal: Yes (if step costs equal).
2. Depth-First Search (DFS): Complete (No in infinite spaces), Time: O(b^m), Space: O(b*m) [Linear space], Optimal: No.
3. Iterative Deepening Search (IDS): Combines the completeness and optimality of BFS with the linear space efficiency of DFS: O(b*d)!
4. A* Search: Complete and Optimal provided h(n) is admissible for tree search and consistent for graph search.`,
  },
  {
    id: 'cs-doc-ai-ml-nlp',
    title: 'Machine Learning, Neural Networks & NLP Processing',
    departmentCode: 'CoSc',
    departmentName: 'Computer Science',
    courseCode: 'CoSc-3112',
    courseTitle: 'Introduction to Artificial Intelligence',
    pageCount: 182,
    fileSize: '4.9 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Machine Learning foundations: Supervised vs Unsupervised, Decision Trees, Artificial Neural Networks (ANN), Perceptrons, Multi-layer Backpropagation, Naive Bayes, and NLP pipelines.',
    chapters: [
      { number: 1, title: 'Machine Learning Basics & Learning Paradigms', pageStart: 1, pageEnd: 40, summary: 'Supervised, Unsupervised, Reinforcement Learning, Training vs Testing data, and Overfitting mitigation.' },
      { number: 2, title: 'Artificial Neural Networks (ANN) & Perceptrons', pageStart: 41, pageEnd: 95, summary: 'Biological neuron vs Artificial perceptron, Activation functions (Sigmoid, ReLU), Multi-Layer Perceptron (MLP), and Error Gradient Descent.' },
      { number: 3, title: 'Probabilistic Reasoning & Naive Bayes Classifier', pageStart: 96, pageEnd: 130, summary: 'Bayes Theorem P(A|B) = [P(B|A)*P(A)]/P(B), Conditional independence assumption, and document text classification.' },
      { number: 4, title: 'Natural Language Processing (NLP) Pipeline', pageStart: 131, pageEnd: 182, summary: 'Morphological analysis, Tokenization, Stemming vs Lemmatization, Parsing, Semantics, Word2Vec, and NLU/NLG applications.' },
    ],
    contentSnippet: `Chapter 2: Multi-Layer Neural Networks & Backpropagation
- Perceptron limitation: A single-layer perceptron can ONLY solve linearly separable problems (cannot solve XOR).
- Multi-layer networks with non-linear activation functions (Sigmoid/ReLU) can approximate ANY continuous function (Universal Approximation Theorem).
- Backpropagation uses the Calculus Chain Rule to compute the gradient of the error function with respect to every weight in the network:
  ΔW_ij = -η * (∂E / ∂W_ij)
This allows deep neural architectures to learn intricate hierarchical feature representations!`,
  },
  {
    id: 'cs-doc-1',
    title: 'Database Systems: Relational Normalization & ACID Invariants',
    departmentCode: 'CoSc',
    departmentName: 'Computer Science',
    courseCode: 'CoSc-3011',
    courseTitle: 'Database Management Systems',
    pageCount: 60,
    fileSize: '5.5 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Functional dependencies, Armstrong axioms, 1NF to BCNF decomposition proofs, transaction concurrency, serializability, and two-phase locking (2PL).',
    chapters: [
      { number: 1, title: 'Relational Model & Functional Dependencies', pageStart: 1, pageEnd: 18, summary: 'Closure of attribute sets and minimal covers.' },
      { number: 2, title: 'Normal Forms (3NF vs BCNF)', pageStart: 19, pageEnd: 38, summary: 'Strict determinant conditions and dependency preservation.' },
      { number: 3, title: 'Transactions, ACID & Concurrency Control', pageStart: 39, pageEnd: 60, summary: 'Conflict serializability, deadlocks, and WAL logging.' },
    ],
    contentSnippet: `Definition 3.2: Boyce-Codd Normal Form (BCNF)
A relation schema R is in BCNF if for every non-trivial functional dependency X -> Y, X is a superkey of R.
3NF relaxes this requirement by allowing Y to be a prime attribute, which can result in redundancy that BCNF eliminates.`,
  },
  {
    id: 'cs-doc-2',
    title: 'Advanced Operating Systems & Memory Virtualization',
    departmentCode: 'CoSc',
    departmentName: 'Computer Science',
    courseCode: 'CoSc-3021',
    courseTitle: 'Operating Systems & Concurrency',
    pageCount: 76,
    fileSize: '8.2 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Process scheduling, semaphores, monitors, Banker algorithm for deadlock avoidance, multi-level paging, and TLB management.',
    chapters: [
      { number: 1, title: 'CPU Scheduling & Synchronization', pageStart: 1, pageEnd: 24, summary: 'Preemptive vs non-preemptive schedulers, Peterson algorithm, Mutex locks.' },
      { number: 2, title: 'Deadlock Avoidance & Banker Algorithm', pageStart: 25, pageEnd: 46, summary: 'Safe sequences and dynamic resource allocation matrices.' },
      { number: 3, title: 'Virtual Memory & Page Replacement', pageStart: 47, pageEnd: 76, summary: 'Paging hardware, TLB miss handling, FIFO, LRU, and Optimal replacement.' },
    ],
    contentSnippet: `Chapter 2: Deadlock Avoidance with Banker's Algorithm
The system state is defined as 'Safe' if there exists at least one allocation sequence <P1, P2, ..., Pn> where each process can satisfy its maximum demand using currently available resources plus resources freed by preceding processes.`,
  },

  // --- Electrical & Computer Engineering (ECE) ---
  {
    id: 'ece-doc-1',
    title: 'Microprocessors & Embedded Microcontrollers (ARM / AVR)',
    departmentCode: 'ECE',
    departmentName: 'Electrical & Computer Engineering',
    courseCode: 'ECE-3122',
    courseTitle: 'Microprocessors & Embedded Systems',
    pageCount: 58,
    fileSize: '5.1 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Bus architectures, memory-mapped I/O, interrupts, timers, ADC conversion, and assembly instruction sets.',
    chapters: [
      { number: 1, title: 'Microcontroller Architecture & RISC vs CISC', pageStart: 1, pageEnd: 20, summary: 'Pipelining, registers, and Harvard vs Von Neumann models.' },
      { number: 2, title: 'Interrupt Handling & Timer Counters', pageStart: 21, pageEnd: 40, summary: 'Interrupt vectors, ISR execution, and PWM waveform generation.' },
      { number: 3, title: 'Interfacing & Serial Protocols (UART, SPI, I2C)', pageStart: 41, pageEnd: 58, summary: 'Master-slave synchronous and asynchronous transmission.' },
    ],
    contentSnippet: `Section 3.1: SPI vs. I2C Bus Comparison
SPI (Serial Peripheral Interface) is a synchronous, full-duplex protocol with four wires (MOSI, MISO, SCK, SS).
I2C is a two-wire (SDA, SCL) half-duplex bus utilizing addressable master-slave communication with pull-up resistors.`,
  },

  // --- Civil Engineering (CE) ---
  {
    id: 'ce-doc-1',
    title: 'Theory of Structures & Indeterminate Structural Analysis',
    departmentCode: 'CE',
    departmentName: 'Civil Engineering',
    courseCode: 'CE-3111',
    courseTitle: 'Theory of Structures I & II',
    pageCount: 82,
    fileSize: '9.4 MB',
    status: 'ready',
    uploadedAt: 'Active Curriculum',
    category: 'Core Lecture Books (PDF)',
    description: 'Shear force & bending moment diagrams, slope-deflection equations, moment distribution method (Hardy Cross), and stiffness matrix methods.',
    chapters: [
      { number: 1, title: 'Determinacy & Trusses Analysis', pageStart: 1, pageEnd: 25, summary: 'Static and kinematic determinacy.' },
      { number: 2, title: 'Slope-Deflection & Moment Distribution', pageStart: 26, pageEnd: 55, summary: 'Hardy Cross iterative method for indeterminate frames.' },
      { number: 3, title: 'Matrix Stiffness Analysis of Frames', pageStart: 56, pageEnd: 82, summary: 'Global stiffness matrix formulation and load vectors.' },
    ],
    contentSnippet: `Moment Distribution Method:
Distribution Factor (DF) is proportional to member relative stiffness K / Sum(K).
Carry-Over Factor (COF) for prismatic beam with fixed far-end is +0.5.`,
  },
];
