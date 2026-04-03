/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Music, 
  Wind, 
  Video, 
  MessageCircle, 
  BarChart3, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Play, 
  Upload, 
  CheckCircle2, 
  Clock, 
  Send, 
  Paperclip, 
  Mic, 
  Star,
  User as UserIcon,
  Search,
  Filter,
  ArrowLeft,
  Plus,
  Download,
  Bookmark,
  Eye,
  Camera,
  Bell,
  Bot,
  Sparkles,
  Music2,
  FolderOpen,
  Library,
  Cloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import Swal from 'sweetalert2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import Markdown from 'react-markdown';

import { cn, UserRole, User, Lesson, Submission, Question, AppNotification } from './types';
import { MOCK_USERS, MOCK_LESSONS, CATEGORIES } from './constants';
import { driveService } from './services/googleDriveService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

// --- Gemini Service ---
const MODELS = ['gemini-3-flash-preview', 'gemini-3-pro-preview', 'gemini-2.5-flash'];

async function callGeminiAI(prompt: string, modelIndex = 0): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return "Vui lòng cấu hình API Key trong môi trường.";

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: MODELS[modelIndex],
      contents: prompt,
    });
    return response.text || "Không có phản hồi từ AI.";
  } catch (error: any) {
    console.error("Gemini Error:", error);
    if (modelIndex < MODELS.length - 1) return callGeminiAI(prompt, modelIndex + 1);
    return null;
  }
}

// --- Piano Sound Engine ---
const playNote = (frequency: number) => {
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
  
  gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 1);
};

const PIANO_NOTES = [
  { note: 'Đô', freq: 261.63, key: 'C' },
  { note: 'Rê', freq: 293.66, key: 'D' },
  { note: 'Mi', freq: 329.63, key: 'E' },
  { note: 'Pha', freq: 349.23, key: 'F' },
  { note: 'Sol', freq: 392.00, key: 'G' },
  { note: 'La', freq: 440.00, key: 'A' },
  { note: 'Si', freq: 493.88, key: 'B' },
  { note: 'Đố', freq: 523.25, key: 'C5' },
];

function PianoKeyboard() {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <Music className="text-blue-500" /> Bàn phím Piano (Đô - Đố)
      </h3>
      <div className="flex justify-center gap-1 bg-slate-900 p-4 rounded-2xl shadow-inner overflow-x-auto">
        {PIANO_NOTES.map((n) => (
          <motion.button
            key={n.note}
            whileTap={{ scale: 0.95, backgroundColor: '#f1f5f9' }}
            onClick={() => playNote(n.freq)}
            className="w-16 h-48 bg-white rounded-b-lg flex flex-col items-center justify-end pb-4 border-x border-slate-200 shadow-md transition-colors hover:bg-slate-50 relative"
          >
            <span className="text-xs font-bold text-slate-400 mb-1">{n.key}</span>
            <span className="text-sm font-bold text-slate-900">{n.note}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500 italic">Nhấn vào phím đàn để nghe âm thanh</p>
    </div>
  );
}

// --- Components ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [view, setView] = useState<'home' | 'lessons' | 'instruments' | 'qa' | 'ai-chat' | 'stats' | 'grading' | 'admin' | 'profile' | 'archive'>('home');
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>(MOCK_LESSONS);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('music_user');
    const savedUsers = localStorage.getItem('music_users');
    const savedSubmissions = localStorage.getItem('music_submissions');
    const savedQuestions = localStorage.getItem('music_questions');
    const savedLessons = localStorage.getItem('music_lessons');
    const savedNotifications = localStorage.getItem('music_notifications');
    const savedView = localStorage.getItem('music_view');
    const savedGrade = localStorage.getItem('music_grade');
    const savedSidebar = localStorage.getItem('music_sidebar');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedSubmissions) setSubmissions(JSON.parse(savedSubmissions));
    if (savedQuestions) setQuestions(JSON.parse(savedQuestions));
    if (savedLessons) {
      const parsedLessons = JSON.parse(savedLessons);
      // Update existing mock lessons with the latest data from MOCK_LESSONS
      // This ensures that if we change titles/URLs in the code, they reflect in the app
      const updatedLessons = parsedLessons.map((l: Lesson) => {
        const mockMatch = MOCK_LESSONS.find(m => m.id === l.id);
        return mockMatch ? { ...l, ...mockMatch } : l;
      });
      
      // Also add any new mock lessons that aren't in the saved list
      const finalLessons = [...updatedLessons];
      MOCK_LESSONS.forEach(mock => {
        if (!finalLessons.find(l => l.id === mock.id)) {
          finalLessons.push(mock);
        }
      });
      setLessons(finalLessons);
    }
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications));
    if (savedView) setView(savedView as any);
    if (savedGrade) setSelectedGrade(JSON.parse(savedGrade));
    if (savedSidebar) setIsSidebarOpen(JSON.parse(savedSidebar));
  }, []);

  // Save data to localStorage
  useEffect(() => {
    if (user) localStorage.setItem('music_user', JSON.stringify(user));
    localStorage.setItem('music_users', JSON.stringify(users));
    localStorage.setItem('music_submissions', JSON.stringify(submissions));
    localStorage.setItem('music_questions', JSON.stringify(questions));
    localStorage.setItem('music_lessons', JSON.stringify(lessons));
    localStorage.setItem('music_notifications', JSON.stringify(notifications));
    localStorage.setItem('music_view', view);
    if (selectedGrade !== null) localStorage.setItem('music_grade', JSON.stringify(selectedGrade));
    localStorage.setItem('music_sidebar', JSON.stringify(isSidebarOpen));
  }, [user, users, submissions, questions, lessons, notifications, view, selectedGrade, isSidebarOpen]);

  const addNotification = (notif: Omit<AppNotification, 'id' | 'date' | 'isRead'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const allLessons = lessons;

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('music_user', JSON.stringify(u));
    if (u.role === UserRole.STUDENT) {
      setSelectedGrade(u.grade || 1);
      
      // Welcome notification
      addNotification({
        userId: u.id,
        title: 'Chào mừng em!',
        message: `Chào mừng ${u.name} đã quay trở lại với MusicEdu. Chúc em có những giờ học nhạc thật vui!`,
        type: 'update'
      });
    } else {
      addNotification({
        userId: u.id,
        title: 'Chào mừng Cô!',
        message: `Chào mừng Cô Nguyễn Thị Thuý Hoa đã quay trở lại. Chúc Cô một ngày làm việc hiệu quả!`,
        type: 'update'
      });
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
    setSelectedGrade(null);
    localStorage.removeItem('music_user');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    localStorage.setItem('music_user', JSON.stringify(updatedUser));
    Swal.fire('Thành công', 'Thông tin cá nhân đã được cập nhật', 'success');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Music className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">MusicEdu</h1>
          <p className="text-slate-500 mb-8">Nền tảng học âm nhạc tiểu học thông minh</p>
          
          <div className="space-y-4">
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Chọn vai trò để bắt đầu</p>
            {users.map((u) => (
              <button
                key={u.id}
                onClick={() => handleLogin(u)}
                className="w-full flex items-center p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all border border-slate-200 group"
              >
                <img src={u.avatar} alt={u.name} className="w-12 h-12 rounded-full mr-4" />
                <div className="text-left">
                  <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{u.name}</div>
                  <div className="text-xs text-slate-500 capitalize">{u.role === UserRole.STUDENT ? `Học sinh Lớp ${u.grade}` : u.role}</div>
                </div>
                <ChevronRight className="ml-auto text-slate-300 group-hover:text-blue-500" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col fixed inset-y-0 z-50",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Music className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl text-slate-900">MusicEdu</span>}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          <SidebarItem 
            icon={<BookOpen size={20} />} 
            label="Bài học" 
            active={view === 'lessons'} 
            onClick={() => setView('lessons')} 
            isOpen={isSidebarOpen}
          />
          <SidebarItem 
            icon={<Wind size={20} />} 
            label="Nhạc cụ" 
            active={view === 'instruments'} 
            onClick={() => setView('instruments')} 
            isOpen={isSidebarOpen}
          />
          <SidebarItem 
            icon={<MessageCircle size={20} />} 
            label="Trò hỏi - Cô trả lời" 
            active={view === 'qa'} 
            onClick={() => setView('qa')} 
            isOpen={isSidebarOpen}
          />
          <SidebarItem 
            icon={<Sparkles size={20} />} 
            label="Hỏi Cô Hoa AI" 
            active={view === 'ai-chat'} 
            onClick={() => setView('ai-chat')} 
            isOpen={isSidebarOpen}
          />
          {user.role === UserRole.TEACHER && (
            <>
              <SidebarItem 
                icon={<CheckCircle2 size={20} />} 
                label="Chấm bài" 
                active={view === 'grading'} 
                onClick={() => setView('grading')} 
                isOpen={isSidebarOpen}
              />
              <SidebarItem 
                icon={<Plus size={20} />} 
                label="Quản lý bài học" 
                active={view === 'admin'} 
                onClick={() => setView('admin')} 
                isOpen={isSidebarOpen}
              />
            </>
          )}
          <SidebarItem 
            icon={<BarChart3 size={20} />} 
            label="Kết quả" 
            active={view === 'stats'} 
            onClick={() => setView('stats')} 
            isOpen={isSidebarOpen}
          />
          <SidebarItem 
            icon={<FolderOpen size={20} />} 
            label="Lưu trữ" 
            active={view === 'archive'} 
            onClick={() => setView('archive')} 
            isOpen={isSidebarOpen}
          />
          <SidebarItem 
            icon={<UserIcon size={20} />} 
            label="Hồ sơ" 
            active={view === 'profile'} 
            onClick={() => setView('profile')} 
            isOpen={isSidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl mb-4">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <div className="font-bold text-sm text-slate-900 truncate">{user.name}</div>
                <div className="text-xs text-slate-500 capitalize">{user.role}</div>
              </div>
            )}
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-2 text-slate-500 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">Đăng xuất</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        isSidebarOpen ? "ml-64" : "ml-20"
      )}>
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-bottom border-slate-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <Settings size={20} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 capitalize">
              {view === 'home' ? 'Trang chủ' : view === 'lessons' ? 'Bài học' : view === 'instruments' ? 'Nhạc cụ' : view === 'qa' ? 'Trò hỏi - Cô trả lời' : view === 'ai-chat' ? 'Hỏi Cô Hoa AI' : view === 'stats' ? 'Thống kê' : 'Chấm bài'}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <NotificationBell 
              notifications={notifications.filter(n => n.userId === user.id)} 
              onMarkRead={markNotificationAsRead}
              onClear={clearNotifications}
            />
            {user.role === UserRole.STUDENT && (
              <div className="flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full font-bold text-sm">
                <Star size={16} fill="currentColor" />
                <span>{(user.points || 0).toLocaleString()} Điểm</span>
              </div>
            )}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Tìm kiếm bài học..." 
                className="bg-slate-100 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
              <CheckCircle2 size={12} />
              <span>Đã lưu tự động</span>
            </div>
          </div>
        </header>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {view === 'home' && <HomeView user={user} setView={setView} />}
            {view === 'lessons' && (
              <LessonsView 
                user={user} 
                selectedGrade={selectedGrade} 
                setSelectedGrade={setSelectedGrade}
                selectedLesson={selectedLesson}
                setSelectedLesson={setSelectedLesson}
                submissions={submissions}
                setSubmissions={setSubmissions}
                allLessons={allLessons}
                setLessons={setLessons}
                addNotification={addNotification}
              />
            )}
            {view === 'instruments' && (
              <InstrumentsView 
                user={user} 
                selectedGrade={selectedGrade}
                selectedLesson={selectedLesson}
                setSelectedLesson={setSelectedLesson}
                allLessons={allLessons}
                setLessons={setLessons}
              />
            )}
            {view === 'qa' && (
              <QAView 
                user={user} 
                questions={questions} 
                setQuestions={setQuestions} 
                aiLoading={aiLoading}
                setAiLoading={setAiLoading}
                addNotification={addNotification}
              />
            )}
            {view === 'ai-chat' && (
              <AIChatView 
                user={user}
              />
            )}
            {view === 'grading' && (
              <GradingView 
                submissions={submissions} 
                setSubmissions={setSubmissions} 
                addNotification={addNotification}
              />
            )}
            {view === 'admin' && (
              <LessonManagementView 
                lessons={lessons} 
                setLessons={setLessons} 
                users={users}
                addNotification={addNotification}
              />
            )}
            {view === 'stats' && <StatsView user={user} submissions={submissions} />}
            {view === 'archive' && <ArchiveView user={user} submissions={submissions} lessons={lessons} />}
            {view === 'profile' && <ProfileView user={user} onUpdate={handleUpdateUser} />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// --- Sub-Views ---

function HomeView({ user, setView }: { user: User, setView: (v: any) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-bold mb-4">Chào mừng {user.name} quay trở lại!</h1>
          <p className="text-blue-100 text-lg mb-8">Hôm nay chúng ta sẽ cùng khám phá những giai điệu tuyệt vời và luyện tập nhạc cụ nhé.</p>
          <button 
            onClick={() => setView('lessons')}
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 transition-all flex items-center gap-2"
          >
            Bắt đầu học ngay <ChevronRight size={20} />
          </button>
        </div>
        <Music className="absolute -right-10 -bottom-10 text-white/10 w-64 h-64 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          icon={<BookOpen className="text-blue-500" />} 
          title="Bài học mới" 
          value="12" 
          desc="Cập nhật tuần này"
          color="blue"
        />
        <DashboardCard 
          icon={<Video className="text-orange-500" />} 
          title="Bài tập đã nộp" 
          value="8" 
          desc="Đã được chấm 5 bài"
          color="orange"
        />
        <DashboardCard 
          icon={<MessageCircle className="text-emerald-500" />} 
          title="Câu hỏi" 
          value="3" 
          desc="Cô giáo đã trả lời"
          color="emerald"
        />
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Clock size={22} className="text-blue-500" /> Tiếp tục học
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_LESSONS.slice(0, 4).map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} onClick={() => {}} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function LessonsView({ 
  user, 
  selectedGrade, 
  setSelectedGrade, 
  selectedLesson, 
  setSelectedLesson,
  submissions,
  setSubmissions,
  allLessons,
  setLessons,
  addNotification
}: any) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredLessons = allLessons.filter((l: any) => 
    l.gradeId === selectedGrade && 
    (activeTab === 'all' || l.category === activeTab)
  );

  if (selectedLesson) {
    return (
      <LessonDetail 
        lesson={selectedLesson} 
        onBack={() => setSelectedLesson(null)} 
        user={user}
        submissions={submissions}
        setSubmissions={setSubmissions}
        setLessons={setLessons}
        addNotification={addNotification}
      />
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Grade Selector */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {[1, 2, 3, 4, 5].map((g) => (
          <button
            key={g}
            onClick={() => setSelectedGrade(g)}
            className={cn(
              "px-6 py-3 rounded-2xl font-bold transition-all flex-shrink-0 border-2",
              selectedGrade === g 
                ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200" 
                : "bg-white border-slate-200 text-slate-500 hover:border-blue-300"
            )}
          >
            Khối Lớp {g}
          </button>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-8 border-b border-slate-200">
        {['all', 'lesson', 'reading', 'appreciation', 'piano', 'recorder', 'melodica'].map((cat) => {
          const category = CATEGORIES.find(c => c.id === cat);
          if (cat !== 'all' && category?.grades && !category.grades.includes(selectedGrade)) return null;
          
          return (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "pb-4 px-2 font-bold transition-all relative",
                activeTab === cat ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
              )}
            >
              {cat === 'all' ? 'Tất cả' : category?.name}
              {activeTab === cat && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Lesson Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredLessons.length > 0 ? (
          filteredLessons.map((lesson) => (
            <LessonCard 
              key={lesson.id} 
              lesson={lesson} 
              onClick={() => setSelectedLesson(lesson)} 
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="text-slate-300" size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Chưa có bài học nào</h3>
            <p className="text-slate-500">Nội dung cho khối lớp này đang được cập nhật.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function LessonDetail({ lesson, onBack, user, submissions, setSubmissions, setLessons, addNotification }: any) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mySubmission = submissions.find((s: any) => s.lessonId === lesson.id && s.studentId === user.id);

  const handleEditLesson = async () => {
    const { value: formValues } = await Swal.fire({
      title: 'Chỉnh sửa bài học',
      html:
        `<div class="space-y-4 text-left">` +
        `<div><label class="text-xs font-bold text-slate-500">Tên bài học</label><input id="swal-input1" class="swal2-input !mt-1" placeholder="Tên bài học" value="${lesson.title}"></div>` +
        `<div><label class="text-xs font-bold text-slate-500">Mô tả</label><textarea id="swal-input2" class="swal2-textarea !mt-1" placeholder="Mô tả bài học">${lesson.description}</textarea></div>` +
        `<div><label class="text-xs font-bold text-slate-500">Link Video (YouTube hoặc URL)</label><input id="swal-input3" class="swal2-input !mt-1" placeholder="Link video" value="${lesson.videoUrl}"></div>` +
        `</div>`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Lưu',
      cancelButtonText: 'Hủy',
      preConfirm: () => {
        const title = (document.getElementById('swal-input1') as HTMLInputElement).value;
        const description = (document.getElementById('swal-input2') as HTMLTextAreaElement).value;
        const videoUrl = (document.getElementById('swal-input3') as HTMLInputElement).value;
        if (!title || !videoUrl) {
          Swal.showValidationMessage('Tên bài học và Link video không được để trống!');
        }
        return { title, description, videoUrl };
      }
    });

    if (formValues && (formValues.title !== lesson.title || formValues.description !== lesson.description || formValues.videoUrl !== lesson.videoUrl)) {
      setLessons((prev: any) => prev.map((l: any) => 
        l.id === lesson.id ? { ...l, ...formValues } : l
      ));
      Swal.fire('Thành công', 'Đã cập nhật bài học', 'success');
    }
  };

  const handleSubmit = async () => {
    if (!videoFile) return;
    
    setIsSubmitting(true);
    let driveFile = null;

    try {
      if (user.googleConnected) {
        // Ensure we have a token
        if (!driveService.isConnected()) {
          await driveService.authenticate();
        }
        driveFile = await driveService.uploadFile(videoFile, user.driveFolderId);
      }
    } catch (error) {
      console.error('Drive upload error:', error);
      // Continue with local submission if Drive fails, but warn user
      Swal.fire('Lưu ý', 'Không thể tải video lên Google Drive, bài nộp sẽ chỉ được lưu tạm thời.', 'warning');
    }

    const newSubmission: Submission = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: user.id,
      lessonId: lesson.id,
      videoUrl: driveFile ? driveFile.webViewLink : URL.createObjectURL(videoFile),
      driveFileId: driveFile?.id,
      driveViewLink: driveFile?.webViewLink,
      status: 'pending',
      date: new Date().toISOString()
    };

    setSubmissions([...submissions, newSubmission]);

    // Notify teacher
    addNotification({
      userId: 't1', // Teacher ID
      title: 'Bài nộp mới!',
      message: `Học sinh ${user.name} vừa nộp bài cho "${lesson.title}".`,
      type: 'grade'
    });

    setIsSubmitting(false);
    setVideoFile(null);
    Swal.fire({
      title: 'Đã nộp bài!',
      text: driveFile 
        ? 'Bài tập của em đã được tải lên Google Drive và gửi tới cô giáo.' 
        : 'Bài tập của em đã được gửi tới cô giáo (Lưu tạm thời).',
      icon: 'success',
      confirmButtonColor: '#3b82f6'
    });
  };

  const isYouTube = lesson.videoUrl.includes('youtube.com') || lesson.videoUrl.includes('youtu.be');
  const getYouTubeEmbedUrl = (url: string) => {
    let videoId = '';
    if (url.includes('v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    }
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors">
        <ArrowLeft size={20} /> Quay lại danh sách
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative group">
            {isYouTube ? (
              <iframe 
                src={getYouTubeEmbedUrl(lesson.videoUrl)}
                className="w-full h-full"
                allowFullScreen
              />
            ) : (
              <video 
                src={lesson.videoUrl} 
                controls 
                className="w-full h-full object-cover"
                poster={lesson.thumbnail}
              />
            )}
          </div>
          
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-slate-900">{lesson.title}</h1>
                {(user.role === UserRole.TEACHER || user.role === UserRole.ADMIN) && (
                  <button 
                    onClick={handleEditLesson}
                    className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-blue-500 transition-colors"
                    title="Chỉnh sửa bài học"
                  >
                    <Settings size={18} />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-blue-500"><Bookmark size={20} /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-blue-500"><Download size={20} /></button>
              </div>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed">{lesson.description}</p>
            
            <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-500">
                <Eye size={18} /> <span>1,240 lượt xem</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <CheckCircle2 size={18} /> <span>450 đã hoàn thành</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Upload size={20} className="text-blue-500" /> Nộp bài tập
            </h3>

            {mySubmission ? (
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500" />
                  <div>
                    <div className="font-bold text-emerald-900">Đã nộp bài</div>
                    <div className="text-xs text-emerald-600">{new Date(mySubmission.date).toLocaleDateString('vi-VN')}</div>
                  </div>
                </div>
                {mySubmission.status === 'graded' ? (
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-blue-900">Điểm: {mySubmission.score}/10</span>
                      <Star className="text-orange-400" fill="currentColor" size={16} />
                    </div>
                    <p className="text-sm text-blue-700 italic">"{mySubmission.comment}"</p>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                    <Clock className="mx-auto mb-2 text-slate-400" />
                    <p className="text-sm text-slate-500">Đang chờ cô giáo chấm bài...</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-slate-500">Quay video em thực hành bài học này và gửi cho cô giáo nhé.</p>
                <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                />
                {!videoFile ? (
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-all flex flex-col items-center gap-2"
                  >
                    <Plus size={32} />
                    <span className="font-bold">Chọn Video</span>
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-3 bg-blue-50 rounded-xl flex items-center justify-between">
                      <span className="text-sm font-medium text-blue-700 truncate max-w-[150px]">{videoFile.name}</span>
                      <button onClick={() => setVideoFile(null)} className="text-red-500 text-xs font-bold">Hủy</button>
                    </div>
                    <button 
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className={cn(
                        "w-full py-3 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2",
                        isSubmitting 
                          ? "bg-slate-200 text-slate-500 cursor-not-allowed" 
                          : "bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700"
                      )}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div 
                            animate={{ rotate: 360 }} 
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          >
                            <Settings size={18} />
                          </motion.div>
                          Đang tải lên Drive...
                        </>
                      ) : 'Nộp bài ngay'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-6 text-white shadow-lg">
            <h3 className="font-bold text-lg mb-2">Ghi chú từ giáo viên</h3>
            <p className="text-orange-100 text-sm leading-relaxed">Hãy chú ý tư thế ngồi và cách đặt tay trên phím đàn như video hướng dẫn ở phút 02:30 nhé!</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InstrumentsView({ user, selectedGrade, selectedLesson, setSelectedLesson, allLessons, setLessons }: any) {
  const instrumentLessons = allLessons.filter((l: any) => 
    l.gradeId === selectedGrade && (l.category === 'piano' || l.category === 'recorder' || l.category === 'melodica')
  );

  if (selectedLesson) {
    return (
      <LessonDetail 
        lesson={selectedLesson} 
        onBack={() => setSelectedLesson(null)} 
        user={user}
        submissions={[]}
        setSubmissions={() => {}}
        setLessons={setLessons}
        addNotification={() => {}}
      />
    );
  }

  return (
    <div className="space-y-8">
      <PianoKeyboard />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {instrumentLessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} onClick={() => setSelectedLesson(lesson)} />
        ))}
      </div>
    </div>
  );
}

function QAView({ user, questions, setQuestions, aiLoading, setAiLoading, addNotification }: any) {
  const [newQuestion, setNewQuestion] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [teacherReply, setTeacherReply] = useState('');

  const displayQuestions = user.role === UserRole.TEACHER 
    ? questions 
    : questions.filter((q: any) => q.studentId === user.id);

  const handleSendQuestion = async () => {
    if (!newQuestion.trim()) return;

    const question: Question = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: user.id,
      content: newQuestion,
      attachments: [],
      replies: [],
      status: 'open',
      date: new Date().toISOString()
    };

    setQuestions([question, ...questions]);
    setNewQuestion('');

    // AI Response Simulation
    setAiLoading(true);
    const aiResponse = await callGeminiAI(`Bạn là một giáo viên âm nhạc tiểu học tên là Cô Nguyễn Thị Thuý Hoa. Hãy trả lời câu hỏi sau của học sinh một cách tự động, thân thiện, dễ hiểu và khuyến khích. Nếu học sinh hỏi về bài hát trong sách Cánh Diều, hãy cung cấp thêm thông tin thú vị về bài hát đó. Câu hỏi: "${newQuestion}"`);
    
    if (aiResponse) {
      const updatedQuestion = {
        ...question,
        status: 'answered' as const,
        replies: [{ userId: 'ai', content: aiResponse, date: new Date().toISOString(), type: 'text' as const }]
      };
      setQuestions((prev: any) => [updatedQuestion, ...prev.filter((q: any) => q.id !== question.id)]);
      if (selectedQuestion?.id === question.id) setSelectedQuestion(updatedQuestion);
      
      // Notify student about AI reply
      addNotification({
        userId: user.id,
        title: 'Cô giáo AI đã trả lời',
        message: 'Cô Nguyễn Thị Thuý Hoa vừa phản hồi câu hỏi của em.',
        type: 'reply'
      });
    }
    setAiLoading(false);
  };

  const handleTeacherReply = () => {
    if (!selectedQuestion || !teacherReply.trim()) return;

    const updatedQuestion = {
      ...selectedQuestion,
      status: 'answered' as const,
      replies: [
        ...selectedQuestion.replies,
        { userId: user.id, content: teacherReply, date: new Date().toISOString(), type: 'text' as const }
      ]
    };

    setQuestions(questions.map((q: any) => q.id === selectedQuestion.id ? updatedQuestion : q));
    setSelectedQuestion(updatedQuestion);
    setTeacherReply('');

    // Notify student about teacher reply
    addNotification({
      userId: selectedQuestion.studentId,
      title: 'Cô giáo đã trả lời',
      message: 'Cô giáo vừa gửi phản hồi cho câu hỏi của em.',
      type: 'reply'
    });

    Swal.fire('Thành công', 'Đã gửi phản hồi cho học sinh', 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-180px)]">
      <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-200 flex flex-col overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-lg text-slate-900">
            {user.role === UserRole.TEACHER ? 'Tất cả câu hỏi' : 'Câu hỏi của em'}
          </h3>
          <Filter size={18} className="text-slate-400 cursor-pointer" />
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {displayQuestions.map((q: any) => (
            <button
              key={q.id}
              onClick={() => setSelectedQuestion(q)}
              className={cn(
                "w-full p-4 rounded-2xl text-left transition-all border",
                selectedQuestion?.id === q.id 
                  ? "bg-blue-50 border-blue-200" 
                  : "bg-white border-slate-100 hover:border-blue-100"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                  q.status === 'answered' ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-orange-600"
                )}>
                  {q.status === 'answered' ? 'Đã trả lời' : 'Đang chờ'}
                </span>
                <span className="text-[10px] text-slate-400">{new Date(q.date).toLocaleDateString('vi-VN')}</span>
              </div>
              <p className="text-sm font-medium text-slate-700 line-clamp-2">{q.content}</p>
              {user.role === UserRole.TEACHER && (
                <div className="mt-2 text-[10px] text-blue-500 font-bold">Học sinh: {q.studentId}</div>
              )}
            </button>
          ))}
          {displayQuestions.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              <MessageCircle className="mx-auto mb-2 opacity-20" size={40} />
              <p className="text-sm">Chưa có câu hỏi nào</p>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 flex flex-col overflow-hidden shadow-sm">
        {selectedQuestion ? (
          <>
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                {selectedQuestion.studentId[0].toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-slate-900">Câu hỏi từ {selectedQuestion.studentId}</div>
                <div className="text-xs text-slate-500">Gửi lúc {new Date(selectedQuestion.date).toLocaleString('vi-VN')}</div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="bg-slate-50 p-4 rounded-2xl max-w-[80%]">
                <p className="text-slate-700">{selectedQuestion.content}</p>
              </div>
              
              {selectedQuestion.replies.map((reply: any, idx: number) => (
                <div key={idx} className={cn(
                  "flex flex-col space-y-2",
                  reply.userId === 'ai' || reply.userId === 't1' ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "p-4 rounded-2xl max-w-[80%] shadow-md",
                    reply.userId === 'ai' || reply.userId === 't1' ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
                  )}>
                    <div className="flex items-center gap-2 mb-2 text-[10px] font-bold uppercase opacity-80">
                      {reply.userId === 'ai' ? <><Star size={12} /> Cô giáo AI phản hồi</> : <><CheckCircle2 size={12} /> Cô giáo phản hồi</>}
                    </div>
                    <div className="prose prose-sm prose-invert">
                      <Markdown>{reply.content}</Markdown>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400">{new Date(reply.date).toLocaleString('vi-VN')}</span>
                </div>
              ))}

              {aiLoading && (
                <div className="flex flex-col items-end space-y-2">
                  <div className="bg-slate-100 p-4 rounded-2xl flex items-center gap-3">
                    <div className="flex gap-1">
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium italic">Cô giáo đang suy nghĩ...</span>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-10 text-center">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <MessageCircle size={48} className="text-blue-200" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Trò hỏi - Cô trả lời</h3>
            <p className="max-w-md">
              {user.role === UserRole.TEACHER 
                ? 'Chọn một câu hỏi từ danh sách bên trái để phản hồi cho học sinh.' 
                : 'Em có thắc mắc gì về bài học hay cách chơi nhạc cụ không? Hãy đặt câu hỏi để cô giáo giải đáp tự động nhé!'}
            </p>
          </div>
        )}

        <div className="p-4 bg-slate-50 border-t border-slate-100">
          {user.role === UserRole.TEACHER ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-2 flex items-center gap-2 shadow-sm">
              <input 
                type="text" 
                value={teacherReply}
                onChange={(e) => setTeacherReply(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTeacherReply()}
                placeholder="Nhập phản hồi của cô..." 
                className="flex-1 border-none focus:ring-0 text-sm py-2"
                disabled={!selectedQuestion}
              />
              <button 
                onClick={handleTeacherReply}
                disabled={!teacherReply.trim() || !selectedQuestion}
                className="bg-emerald-600 text-white p-2 rounded-xl hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-2 flex items-center gap-2 shadow-sm">
              <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><Paperclip size={20} /></button>
              <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><Mic size={20} /></button>
              <input 
                type="text" 
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendQuestion()}
                placeholder="Nhập câu hỏi của em tại đây..." 
                className="flex-1 border-none focus:ring-0 text-sm py-2"
              />
              <button 
                onClick={handleSendQuestion}
                disabled={!newQuestion.trim() || aiLoading}
                className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AIChatView({ user }: { user: User }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string, date: string }[]>([
    { role: 'ai', content: `Chào ${user.name}! Cô là Cô Hoa AI, trợ lý âm nhạc của em. Em có câu hỏi gì về bài học, nhạc cụ hay âm nhạc nói chung không?`, date: new Date().toISOString() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { role: 'user' as const, content: input, date: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const prompt = `Bạn là Cô Nguyễn Thị Thuý Hoa, giáo viên âm nhạc tiểu học thân thiện. 
      Hãy trả lời câu hỏi của học sinh tên ${user.name} một cách ngắn gọn, dễ hiểu, khuyến khích và mang tính giáo dục âm nhạc. 
      Nếu học sinh hỏi về các bài hát trong chương trình tiểu học (đặc biệt là bộ sách Cánh Diều), hãy cung cấp thông tin chính xác và thú vị.
      Câu hỏi của học sinh: "${input}"`;

      const response = await callGeminiAI(prompt);
      const aiMsg = { 
        role: 'ai' as const, 
        content: response || "Xin lỗi em, Cô đang gặp chút trục trặc kỹ thuật. Em thử hỏi lại sau nhé!", 
        date: new Date().toISOString() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Chat Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-180px)] flex flex-col bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-blue-600 text-white flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
          <Bot size={28} />
        </div>
        <div>
          <h3 className="font-bold text-lg">Cô Hoa AI</h3>
          <div className="flex items-center gap-2 text-xs text-blue-100">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Đang trực tuyến • Sẵn sàng hỗ trợ em
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
        {messages.map((msg, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={idx}
            className={cn(
              "flex gap-3",
              msg.role === 'user' ? "flex-row-reverse" : "flex-row"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs",
              msg.role === 'user' ? "bg-blue-100 text-blue-600" : "bg-blue-600 text-white"
            )}>
              {msg.role === 'user' ? user.name[0].toUpperCase() : <Sparkles size={14} />}
            </div>
            <div className={cn(
              "p-4 rounded-2xl max-w-[80%] shadow-sm",
              msg.role === 'user' ? "bg-white text-slate-700 rounded-tr-none" : "bg-blue-600 text-white rounded-tl-none"
            )}>
              <div className="text-sm leading-relaxed">
                <Markdown>{msg.content}</Markdown>
              </div>
              <div className={cn(
                "mt-2 text-[9px] opacity-60",
                msg.role === 'user' ? "text-slate-400" : "text-blue-100"
              )}>
                {new Date(msg.date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
              <Sparkles size={14} className="animate-spin" />
            </div>
            <div className="bg-blue-600 text-white p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex gap-2 bg-slate-100 p-2 rounded-2xl">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Nhập câu hỏi của em tại đây..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-2"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-200"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 text-center mt-2">
          Cô Hoa AI có thể trả lời chưa hoàn toàn chính xác, em hãy tham khảo thêm bài học nhé!
        </p>
      </div>
    </div>
  );
}

function GradingView({ submissions, setSubmissions, addNotification }: any) {
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);
  const [score, setScore] = useState(10);
  const [comment, setComment] = useState('');
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);

  const handleGrade = () => {
    if (!selectedSub) return;
    const updated = submissions.map((s: any) => {
      if (s.id === selectedSub.id) {
        return { ...s, score, comment, status: 'graded' };
      }
      return s;
    });
    setSubmissions(updated);

    // Notify student about grade
    addNotification({
      userId: selectedSub.studentId,
      title: 'Bài tập đã được chấm điểm',
      message: `Cô giáo đã chấm bài "${selectedSub.lessonId}". Điểm của em là: ${score}/10`,
      type: 'grade'
    });

    setSelectedSub(null);
    setScore(10);
    setComment('');
    Swal.fire('Đã chấm điểm!', 'Kết quả đã được gửi cho học sinh.', 'success');
  };

  const handleAiSuggest = async () => {
    if (!selectedSub) return;
    setIsAiSuggesting(true);
    const suggestion = await callGeminiAI(`Bạn là một giáo viên âm nhạc tiểu học. Hãy đưa ra nhận xét tự động cho bài tập video của học sinh. Bài học có ID là: ${selectedSub.lessonId}. Hãy viết một nhận xét thân thiện, khích lệ và mang tính xây dựng. Nhận xét nên ngắn gọn khoảng 2-3 câu.`);
    if (suggestion) {
      setComment(suggestion);
    }
    setIsAiSuggesting(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 font-bold text-lg">Bài tập chờ chấm</div>
        <div className="divide-y divide-slate-100">
          {submissions.filter((s: any) => s.status === 'pending').map((s: any) => (
            <button 
              key={s.id} 
              onClick={() => setSelectedSub(s)}
              className={cn(
                "w-full p-4 text-left hover:bg-slate-50 transition-all flex items-center gap-3",
                selectedSub?.id === s.id && "bg-blue-50"
              )}
            >
              <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s.studentId}`} alt="avatar" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="font-bold text-sm truncate">Học sinh {s.studentId}</div>
                <div className="text-xs text-slate-500 truncate">Bài: {s.lessonId}</div>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </button>
          ))}
          {submissions.filter((s: any) => s.status === 'pending').length === 0 && (
            <div className="p-10 text-center text-slate-400">
              <CheckCircle2 className="mx-auto mb-2 opacity-20" size={40} />
              <p className="text-sm">Đã chấm hết bài tập!</p>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        {selectedSub ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
            <h3 className="text-xl font-bold">Chấm bài: Học sinh {selectedSub.studentId}</h3>
            <div className="aspect-video bg-black rounded-2xl overflow-hidden relative group">
              <video src={selectedSub.videoUrl} controls className="w-full h-full" />
              {selectedSub.driveViewLink && (
                <a 
                  href={selectedSub.driveViewLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg text-blue-600 hover:bg-white transition-all flex items-center gap-2 text-xs font-bold"
                >
                  <img src="https://www.gstatic.com/images/branding/product/1x/drive_48dp.png" alt="" className="w-4 h-4" />
                  Mở trong Google Drive
                </a>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Điểm số (1-10)</label>
                <input 
                  type="number" 
                  min="1" max="10" 
                  value={score}
                  onChange={(e) => setScore(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl p-3"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-700">Nhận xét</label>
                  <button 
                    onClick={handleAiSuggest}
                    disabled={isAiSuggesting}
                    className="text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-lg transition-all"
                  >
                    <Star size={12} className={cn(isAiSuggesting && "animate-spin")} />
                    {isAiSuggesting ? 'Đang gợi ý...' : 'AI Gợi ý nhận xét'}
                  </button>
                </div>
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Nhập nhận xét của cô..."
                  className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 h-24"
                />
              </div>
            </div>
            <button 
              onClick={handleGrade}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
            >
              Hoàn tất chấm bài
            </button>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-white rounded-3xl border border-slate-200 border-dashed p-20 text-center">
            <Eye size={48} className="mb-4 opacity-20" />
            <p>Chọn một bài tập bên trái để bắt đầu chấm điểm.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function LessonManagementView({ lessons, setLessons, users, addNotification }: any) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [gradeId, setGradeId] = useState(1);
  const [category, setCategory] = useState<'lesson' | 'reading' | 'piano' | 'recorder' | 'melodica'>('lesson');
  const [videoType, setVideoType] = useState<'upload' | 'youtube'>('upload');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [importantUpdate, setImportantUpdate] = useState('');
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSendUpdate = () => {
    if (!importantUpdate.trim()) return;
    
    // Notify all students
    users.filter((u: any) => u.role === UserRole.STUDENT).forEach((student: any) => {
      addNotification({
        userId: student.id,
        title: 'Cập nhật quan trọng!',
        message: importantUpdate,
        type: 'update'
      });
    });

    setImportantUpdate('');
    Swal.fire('Thành công', 'Đã gửi thông báo cập nhật tới tất cả học sinh', 'success');
  };

  const handleAddLesson = () => {
    if (!title || (videoType === 'upload' && !videoFile && !editingLessonId) || (videoType === 'youtube' && !youtubeUrl)) {
      Swal.fire('Lỗi', 'Vui lòng điền đầy đủ thông tin', 'error');
      return;
    }

    if (editingLessonId) {
      const updatedLessons = lessons.map((l: any) => {
        if (l.id === editingLessonId) {
          return {
            ...l,
            title,
            description,
            gradeId,
            category,
            videoUrl: videoType === 'youtube' ? youtubeUrl : (videoFile ? URL.createObjectURL(videoFile) : l.videoUrl)
          };
        }
        return l;
      });
      setLessons(updatedLessons);
      setEditingLessonId(null);
      Swal.fire('Thành công', 'Đã cập nhật bài học', 'success');
    } else {
      const newLesson: Lesson = {
        id: 'custom-' + Math.random().toString(36).substr(2, 9),
        gradeId,
        title,
        description,
        videoUrl: videoType === 'youtube' ? youtubeUrl : URL.createObjectURL(videoFile!),
        thumbnail: 'https://picsum.photos/seed/' + Math.random() + '/400/225',
        category
      };

      setLessons([...lessons, newLesson]);

      // Notify all students in this grade
      users.filter((u: any) => u.role === UserRole.STUDENT && u.grade === gradeId).forEach((student: any) => {
        addNotification({
          userId: student.id,
          title: 'Bài học mới!',
          message: `Cô giáo vừa thêm bài học mới: "${title}" cho Lớp ${gradeId}.`,
          type: 'lesson'
        });
      });
      Swal.fire('Thành công', 'Đã thêm bài học mới', 'success');
    }

    setTitle('');
    setDescription('');
    setYoutubeUrl('');
    setVideoFile(null);
  };

  const handleEdit = (lesson: any) => {
    setEditingLessonId(lesson.id);
    setTitle(lesson.title);
    setDescription(lesson.description);
    setGradeId(lesson.gradeId);
    setCategory(lesson.category);
    if (lesson.videoUrl.includes('youtube.com') || lesson.videoUrl.includes('youtu.be')) {
      setVideoType('youtube');
      setYoutubeUrl(lesson.videoUrl);
    } else {
      setVideoType('upload');
    }
  };

  const handleCancelEdit = () => {
    setEditingLessonId(null);
    setTitle('');
    setDescription('');
    setYoutubeUrl('');
    setVideoFile(null);
  };

  const handleDelete = (id: string) => {
    Swal.fire({
      title: 'Xác nhận xóa?',
      text: "Bạn không thể hoàn tác hành động này!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Xóa ngay'
    }).then((result) => {
      if (result.isConfirmed) {
        setLessons(lessons.filter((l: any) => l.id !== id));
        Swal.fire('Đã xóa!', 'Bài học đã được gỡ bỏ.', 'success');
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6 shadow-sm">
          <h3 className="text-xl font-bold flex items-center gap-2">
            {editingLessonId ? <Settings className="text-blue-500" /> : <Plus className="text-blue-500" />} 
            {editingLessonId ? 'Chỉnh sửa bài học' : 'Thêm bài học mới'}
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Tiêu đề bài học</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: Bài hát Reo vang bình minh"
                className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Mô tả</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Nhập mô tả bài học..."
                className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 text-sm h-24"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Khối lớp</label>
                <select 
                  value={gradeId}
                  onChange={(e) => setGradeId(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 text-sm"
                >
                  {[1, 2, 3, 4, 5].map(g => <option key={g} value={g}>Lớp {g}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Danh mục</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 text-sm"
                >
                  <option value="lesson">Bài học</option>
                  <option value="reading">Bài đọc nhạc</option>
                  <option value="piano">Piano</option>
                  <option value="recorder">Recorder</option>
                  <option value="melodica">Melodica</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase">Nguồn Video</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setVideoType('upload')}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
                    videoType === 'upload' ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                  )}
                >
                  Tải lên tệp
                </button>
                <button 
                  onClick={() => setVideoType('youtube')}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
                    videoType === 'youtube' ? "bg-red-600 text-white" : "bg-slate-100 text-slate-500"
                  )}
                >
                  YouTube Link
                </button>
              </div>

              {videoType === 'upload' ? (
                <div className="space-y-2">
                  <input 
                    type="file" 
                    accept="video/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-6 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-all flex flex-col items-center gap-1"
                  >
                    <Upload size={24} />
                    <span className="text-xs font-bold">{videoFile ? videoFile.name : 'Chọn tệp video'}</span>
                  </button>
                </div>
              ) : (
                <input 
                  type="text" 
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="Dán link YouTube tại đây..."
                  className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 text-sm"
                />
              )}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleAddLesson}
                className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all mt-4"
              >
                {editingLessonId ? 'Cập nhật bài học' : 'Lưu bài học'}
              </button>
              {editingLessonId && (
                <button 
                  onClick={handleCancelEdit}
                  className="bg-slate-100 text-slate-600 px-6 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all mt-4"
                >
                  Hủy
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6 shadow-sm">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Bell className="text-orange-500" /> Gửi thông báo
          </h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Nội dung thông báo</label>
              <textarea 
                value={importantUpdate}
                onChange={(e) => setImportantUpdate(e.target.value)}
                placeholder="Nhập nội dung cập nhật quan trọng..."
                className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 text-sm h-24"
              />
            </div>
            <button 
              onClick={handleSendUpdate}
              disabled={!importantUpdate.trim()}
              className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition-all disabled:opacity-50"
            >
              Gửi thông báo ngay
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm h-fit">
        <div className="p-6 border-b border-slate-100 font-bold text-lg">Danh sách tất cả bài học</div>
        <div className="divide-y divide-slate-100 max-h-[800px] overflow-y-auto">
          {lessons.map((l: any) => (
            <div key={l.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-all">
              <img src={l.thumbnail} className="w-24 h-16 rounded-lg object-cover" alt="" />
              <div className="flex-1">
                <div className="font-bold text-slate-900">{l.title}</div>
                <div className="text-xs text-slate-500">Lớp {l.gradeId} • {l.category}</div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleEdit(l)}
                  className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                >
                  Sửa
                </button>
                <button 
                  onClick={() => handleDelete(l.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
          {lessons.length === 0 && (
            <div className="p-20 text-center text-slate-400">
              <BookOpen className="mx-auto mb-2 opacity-20" size={48} />
              <p>Chưa có bài học nào.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileView({ user, onUpdate }: { user: User, onUpdate: (u: User) => void }) {
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdate({ ...user, name, avatar });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-8">
        <div className="flex flex-col items-center gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-100 shadow-lg">
              <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-all"
            >
              <Camera size={20} />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
            <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">{user.role}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Họ và tên</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Vai trò</label>
            <input 
              type="text" 
              value={user.role === UserRole.TEACHER ? 'Giáo viên' : user.role === UserRole.STUDENT ? 'Học sinh' : 'Quản trị viên'}
              disabled
              className="w-full bg-slate-100 border-slate-200 rounded-xl p-3 text-slate-500 cursor-not-allowed"
            />
          </div>

          {user.role === UserRole.STUDENT && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Khối lớp</label>
              <input 
                type="text" 
                value={`Lớp ${user.grade}`}
                disabled
                className="w-full bg-slate-100 border-slate-200 rounded-xl p-3 text-slate-500 cursor-not-allowed"
              />
            </div>
          )}

          <button 
            onClick={handleSave}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
          >
            Lưu thay đổi
          </button>

          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Cloud size={18} className="text-blue-500" /> Kết nối lưu trữ đám mây
            </h3>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                  <img src="https://www.gstatic.com/images/branding/product/1x/drive_48dp.png" alt="Google Drive" className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Google Drive</div>
                  <div className="text-xs text-slate-500">
                    {user.googleConnected ? 'Đã kết nối' : 'Chưa kết nối'}
                  </div>
                </div>
              </div>
              <button 
                onClick={async () => {
                  try {
                    await driveService.authenticate();
                    let folderId = user.driveFolderId;
                    if (!folderId) {
                      folderId = await driveService.createFolder('MusicEdu Submissions');
                    }
                    onUpdate({ ...user, googleConnected: true, driveFolderId: folderId });
                    Swal.fire('Thành công', 'Đã kết nối Google Drive và tạo thư mục nộp bài', 'success');
                  } catch (error) {
                    console.error('Google Drive connection error:', error);
                    Swal.fire('Lỗi', 'Không thể kết nối Google Drive. Vui lòng thử lại.', 'error');
                  }
                }}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                  user.googleConnected 
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200" 
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                )}
              >
                {user.googleConnected ? 'Đã kết nối' : 'Kết nối ngay'}
              </button>
            </div>
            <p className="mt-3 text-[10px] text-slate-400 leading-relaxed">
              Kết nối Google Drive giúp lưu trữ video bài tập an toàn, không bị mất khi thoát ứng dụng và giúp giáo viên dễ dàng quản lý bài nộp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArchiveView({ user, submissions, lessons }: any) {
  const [activeTab, setActiveTab] = useState<'submissions' | 'grading'>('submissions');
  
  const mySubmissions = submissions.filter((s: any) => 
    user.role === UserRole.TEACHER ? true : s.studentId === user.id
  );

  const getLessonTitle = (id: string) => {
    return lessons.find((l: any) => l.id === id)?.title || id;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 w-fit">
        <button 
          onClick={() => setActiveTab('submissions')}
          className={cn(
            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2",
            activeTab === 'submissions' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-slate-500 hover:bg-slate-50"
          )}
        >
          <Upload size={18} />
          Học sinh nộp bài
        </button>
        <button 
          onClick={() => setActiveTab('grading')}
          className={cn(
            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2",
            activeTab === 'grading' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-slate-500 hover:bg-slate-50"
          )}
        >
          <CheckCircle2 size={18} />
          Giáo viên chấm bài
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-lg">
            {activeTab === 'submissions' ? 'Danh sách bài tập đã nộp' : 'Lịch sử chấm điểm & nhận xét'}
          </h3>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Tự động đồng bộ LocalStorage
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Bài học</th>
                <th className="px-6 py-4">Người nộp</th>
                <th className="px-6 py-4">Ngày nộp</th>
                <th className="px-6 py-4">Trạng thái</th>
                {activeTab === 'grading' && <th className="px-6 py-4">Kết quả</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mySubmissions
                .filter((s: any) => activeTab === 'submissions' ? true : s.status === 'graded')
                .map((s: any) => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="font-medium text-slate-900">{getLessonTitle(s.lessonId)}</div>
                      {s.driveViewLink && (
                        <a href={s.driveViewLink} target="_blank" rel="noopener noreferrer" title="Xem trên Google Drive">
                          <img src="https://www.gstatic.com/images/branding/product/1x/drive_48dp.png" alt="" className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity" />
                        </a>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono uppercase">{s.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s.studentId}`} alt="" />
                      </div>
                      <span className="text-sm text-slate-600">Học sinh {s.studentId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {new Date(s.date).toLocaleString('vi-VN')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      s.status === 'graded' ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-700"
                    )}>
                      {s.status === 'graded' ? 'Đã chấm' : 'Chờ chấm'}
                    </span>
                  </td>
                  {activeTab === 'grading' && (
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-blue-600 font-bold">{s.score}/10</span>
                        <span className="text-xs text-slate-500 italic truncate max-w-[200px]">"{s.comment}"</span>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {mySubmissions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-slate-400">
                    <FolderOpen className="mx-auto mb-2 opacity-20" size={48} />
                    <p>Thư mục trống. Chưa có dữ liệu lưu trữ.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function StatsView({ user, submissions }: any) {
  const gradedSubmissions = submissions.filter((s: any) => s.studentId === user.id && s.status === 'graded');
  
  const barData = {
    labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
    datasets: [
      {
        label: 'Số bài đã nộp',
        data: [2, 3, 1, 2],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
    ],
  };

  const pieData = {
    labels: ['Hoàn thành', 'Đang chờ', 'Chưa làm'],
    datasets: [
      {
        data: [8, 2, 5],
        backgroundColor: [
          'rgba(16, 185, 129, 0.5)',
          'rgba(245, 158, 11, 0.5)',
          'rgba(239, 68, 68, 0.5)',
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-lg mb-6">Tiến độ học tập theo tuần</h3>
          <Bar data={barData} />
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-lg mb-6">Tỷ lệ hoàn thành bài học</h3>
          <div className="max-w-[300px] mx-auto">
            <Pie data={pieData} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 font-bold text-lg">Bảng điểm chi tiết</div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Bài học</th>
              <th className="px-6 py-4">Ngày nộp</th>
              <th className="px-6 py-4">Điểm</th>
              <th className="px-6 py-4">Nhận xét</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {gradedSubmissions.map((s: any) => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{s.lessonId}</td>
                <td className="px-6 py-4 text-slate-500 text-sm">{new Date(s.date).toLocaleDateString('vi-VN')}</td>
                <td className="px-6 py-4">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold text-sm">{s.score}/10</span>
                </td>
                <td className="px-6 py-4 text-slate-600 text-sm italic">"{s.comment}"</td>
              </tr>
            ))}
            {gradedSubmissions.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-slate-400">Chưa có bài tập nào được chấm điểm.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- Shared UI Components ---

function SidebarItem({ icon, label, active, onClick, isOpen }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-xl transition-all group",
        active 
          ? "bg-blue-50 text-blue-600 font-bold" 
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
      )}
    >
      <div className={cn("transition-transform group-hover:scale-110", active && "text-blue-600")}>
        {icon}
      </div>
      {isOpen && <span className="text-sm">{label}</span>}
      {active && isOpen && <div className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full" />}
    </button>
  );
}

function DashboardCard({ icon, title, value, desc, color }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    emerald: "bg-emerald-50 text-emerald-600"
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", colors[color])}>
        {icon}
      </div>
      <div className="text-slate-500 text-sm font-medium mb-1">{title}</div>
      <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
      <div className="text-xs text-slate-400">{desc}</div>
    </div>
  );
}

function LessonCard({ lesson, onClick }: { lesson: Lesson, onClick: () => void }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
    >
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={lesson.thumbnail} 
          alt={lesson.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-blue-600 scale-0 group-hover:scale-100 transition-transform duration-300 shadow-lg">
            <Play fill="currentColor" size={20} />
          </div>
        </div>
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase text-slate-700 shadow-sm">
          {lesson.category}
        </div>
      </div>
      <div className="p-5">
        <h4 className="font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{lesson.title}</h4>
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{lesson.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
            <Clock size={12} /> 15 phút
          </div>
          <div className="text-blue-600 font-bold text-xs flex items-center gap-1">
            Học ngay <ChevronRight size={14} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NotificationBell({ notifications, onMarkRead, onClear }: { notifications: AppNotification[], onMarkRead: (id: string) => void, onClear: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-slate-100 rounded-full text-slate-500 relative transition-all"
      >
        <Bell size={22} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-bold text-slate-900">Thông báo</h3>
                <button 
                  onClick={onClear}
                  className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-wider"
                >
                  Xóa tất cả
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div 
                      key={n.id} 
                      onClick={() => {
                        onMarkRead(n.id);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "p-4 border-b border-slate-50 last:border-0 cursor-pointer transition-colors",
                        n.isRead ? "bg-white opacity-60" : "bg-blue-50/30 hover:bg-blue-50/50"
                      )}
                    >
                      <div className="flex gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                          n.type === 'lesson' ? "bg-blue-100 text-blue-600" :
                          n.type === 'reply' ? "bg-emerald-100 text-emerald-600" :
                          n.type === 'grade' ? "bg-orange-100 text-orange-600" : "bg-slate-100 text-slate-600"
                        )}>
                          {n.type === 'lesson' ? <BookOpen size={14} /> :
                           n.type === 'reply' ? <MessageCircle size={14} /> :
                           n.type === 'grade' ? <Star size={14} /> : <Bell size={14} />}
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-xs text-slate-900 mb-0.5">{n.title}</div>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{n.message}</p>
                          <div className="mt-1.5 text-[9px] text-slate-400 font-medium">
                            {new Date(n.date).toLocaleString('vi-VN')}
                          </div>
                        </div>
                        {!n.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full mt-1 flex-shrink-0" />}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-10 text-center text-slate-400">
                    <Bell className="mx-auto mb-2 opacity-10" size={40} />
                    <p className="text-xs">Không có thông báo mới</p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
