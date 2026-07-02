'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GlobalSidebar } from '@/components/GlobalSidebar';
import { SpacesView } from '@/components/SpacesView';
import { MessagesCenter } from '@/components/MessagesCenter';
import { EarlyWarningRadar } from '@/components/EarlyWarningRadar';
import { ClassRoster } from '@/components/ClassRoster';
import { EducationalCalendar } from '@/components/EducationalCalendar';
import { ArrowRight, Clock, Globe, Laptop, BookOpen, Layers, BrainCircuit, Building, BarChart2, Calendar, AlertCircle, Compass, Zap, Sun, CalendarRange, Users } from 'lucide-react';

import taliaLogo from '@/assets/talia-learn-logo.png';

const dict = {
  ar: {
    teacherView: 'عرض المعلم',
    studentView: 'عرض الطالب',
    parentView: 'عرض ولي الأمر',
    welcomeTeacher: 'مرحباً بكِ، سارة! 👋',
    welcomeStudent: 'مرحباً بك، أليكس! 👋',
    welcomeParent: 'مرحباً بك السيد ديفيد! 👋',
    teacherSubtitle: 'لديكِ مهام لتقييمها في 3 فصول.',
    studentSubtitle: 'مستعد لحصصك اليوم؟',
    parentSubtitle: 'متابعة أداء أليكس.',
    teacherName: 'سارة جنكينز',
    studentName: 'أليكس جونسون',
    parentName: 'ديفيد جونسون',
    teacherRole: 'معلم أول • رياضيات',
    studentRole: 'طالب • 10-A',
    parentRole: 'ولي أمر',
    allClasses: 'جميع الفصول',
    yourCourses: 'دوراتك الدراسية',
    syllabusProgress: 'تقدم المنهج',
    studentsCount: '24 طالب',
    loginTitle: 'تسجيل الدخول',
    loginSubtitle: 'مرحباً بك في تاليا ليرن',
    username: 'اسم المستخدم',
    password: 'كلمة المرور',
    signIn: 'دخول للمنصة',
    demoLoginAs: 'أو الدخول التجريبي كـ',
    teacherAccount: 'حساب المعلم',
    studentAccount: 'حساب الطالب',
    parentAccount: 'حساب ولي الأمر',
    theFutureOfEducation: 'مستقبل التعليم',
  },
  en: {
    teacherView: 'Teacher View',
    studentView: 'Student View',
    parentView: 'Parent View',
    welcomeTeacher: 'Welcome back, Sarah! 👋',
    welcomeStudent: 'Welcome back, Alex! 👋',
    welcomeParent: 'Welcome back, Mr. Johnson! 👋',
    teacherSubtitle: 'You have assignments to grade across 3 classes.',
    studentSubtitle: 'Ready for your classes today?',
    parentSubtitle: 'Viewing Alex\'s dashboard.',
    teacherName: 'Sarah Jenkins',
    studentName: 'Alex Johnson',
    parentName: 'David Johnson',
    teacherRole: 'Senior Teacher • Mathematics',
    studentRole: 'Student • 10-A',
    parentRole: 'Parent',
    allClasses: 'All Classes',
    yourCourses: 'Your Courses',
    syllabusProgress: 'Syllabus Progress',
    studentsCount: '24 Students',
    loginTitle: 'Login',
    loginSubtitle: 'Welcome to Talia Learn',
    username: 'Username',
    password: 'Password',
    signIn: 'Sign In',
    demoLoginAs: 'Or Demo Login as',
    teacherAccount: 'Teacher Account',
    studentAccount: 'Student Account',
    parentAccount: 'Parent Account',
    theFutureOfEducation: 'The Future of Education',
  }
};

const translatedCourses = {
  ar: {
    'chem101': { title: 'الكيمياء', nextDue: 'مطلوب تقرير المختبر غداً' },
    'eng201': { title: 'الأدب الإنجليزي', nextDue: 'مسودة المقال مطلوبة بعد يومين' },
    'phys301': { title: 'فيزياء متقدمة', nextDue: 'امتحان منتصف الفصل الجمعة' },
    'hist105': { title: 'تاريخ العالم', nextDue: 'مراجعة ورقة البحث' }
  },
  en: {
    'chem101': { title: 'Chemistry', nextDue: 'Lab Report due tomorrow' },
    'eng201': { title: 'English Literature', nextDue: 'Essay Draft due in 2 days' },
    'phys301': { title: 'Advanced Physics', nextDue: 'Midterm Exam Friday' },
    'hist105': { title: 'World History', nextDue: 'Research Paper review' }
  }
};

export default function Dashboard() {
  const [activeSpace, setActiveSpace] = useState<string | null>(null);
  const [isSidebarPinned, setIsSidebarPinned] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All Classes');
  
  // Auth & Global State
  const [language, setLanguage] = useState<'ar' | 'en'>('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'teacher' | 'student' | 'parent' | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [logoError, setLogoError] = useState(false);

  const t = dict[language];

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUsername('');
    setPassword('');
  };

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (username.toLowerCase() === 'teacher' || username.toLowerCase() === 'student' || username.toLowerCase() === 'parent') {
      setUserRole(username.toLowerCase() as 'teacher' | 'student' | 'parent');
      setIsLoggedIn(true);
    }
  };

  const handleDemoLogin = (role: 'teacher' | 'student' | 'parent') => {
    setUsername(role);
    setPassword('123');
  };

  const courses = [
    { id: 'chem101', title: translatedCourses[language]['chem101'].title, code: 'CHEM 101', className: '10-A', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600&h=400', progress: 65, nextDue: translatedCourses[language]['chem101'].nextDue, pendingGradingCount: 5, progressColor: 'bg-emerald-500' },
    { id: 'eng201', title: translatedCourses[language]['eng201'].title, code: 'ENG 201', className: '10-B', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600&h=400', progress: 42, nextDue: translatedCourses[language]['eng201'].nextDue, pendingGradingCount: 12, progressColor: 'bg-indigo-500' },
    { id: 'phys301', title: translatedCourses[language]['phys301'].title, code: 'PHYS 301', className: '11-C', image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=600&h=400', progress: 88, nextDue: translatedCourses[language]['phys301'].nextDue, pendingGradingCount: 0, progressColor: 'bg-cyan-500' },
    { id: 'hist105', title: translatedCourses[language]['hist105'].title, code: 'HIST 105', className: '10-A', image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600&h=400', progress: 12, nextDue: translatedCourses[language]['hist105'].nextDue, pendingGradingCount: 3, progressColor: 'bg-amber-500' },
  ];

  const classes = ['All Classes', '10-A', '10-B', '11-C'];

  const filteredCourses = activeFilter === 'All Classes' 
    ? courses 
    : courses.filter(c => c.className === activeFilter);

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'} style={{ fontFamily: "'Cairo', sans-serif" }}>
      {!isLoggedIn ? (
        // --- LOGIN PAGE ---
        <div className="w-screen h-screen flex relative">
          {/* Form Side (Pure White Panel) */}
          <div className="w-full lg:flex-1 bg-white relative flex flex-col">
            {/* The Header (Horizontal, Absolute Top) */}
            <div className="absolute top-0 w-full p-6 flex justify-between items-start z-10">
              <button 
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                type="button"
              >
                <Globe size={16} />
                <span dir="ltr">{language === 'ar' ? 'English' : 'عربي'}</span>
              </button>
            </div>

            {/* The Form (Centered) */}
            <div className="max-w-md w-full mx-auto flex flex-col justify-center flex-1 px-8 lg:px-0 mt-16 lg:mt-0">
              {!logoError ? (
                <div className="flex items-center justify-center w-64 h-20 mx-auto mb-10">
                  <img 
                    src={typeof taliaLogo === 'string' ? taliaLogo : taliaLogo.src} 
                    alt="Talia Learn Logo" 
                    className="w-full h-full object-contain"
                    onError={() => setLogoError(true)}
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 w-64 h-20 mx-auto mb-10">
                  <div className="w-12 h-12 rounded bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">T</span>
                  </div>
                  <span className="text-3xl font-black text-orange-600 tracking-tight" style={{ fontFamily: "'Cairo', sans-serif" }}>Talia Learn</span>
                </div>
              )}

              <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">{t.loginTitle}</h1>
                <p className="text-gray-500 text-lg">{t.loginSubtitle}</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.username}</label>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
                    placeholder="Enter username"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.password}</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors mt-2"
                >
                  {t.signIn}
                </button>
              </form>

              {/* Demo Login Container */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white px-4 text-gray-500">{t.demoLoginAs}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <button 
                    onClick={() => handleDemoLogin('teacher')}
                    type="button"
                    className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-orange-50 hover:border-orange-200 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-2 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <BookOpen size={20} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{t.teacherAccount}</span>
                  </button>
                  <button 
                    onClick={() => handleDemoLogin('student')}
                    type="button"
                    className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-orange-50 hover:border-orange-200 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-2 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <Laptop size={20} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{t.studentAccount}</span>
                  </button>
                  <button 
                    onClick={() => handleDemoLogin('parent')}
                    type="button"
                    className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:bg-orange-50 hover:border-orange-200 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-2 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <Users size={20} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{t.parentAccount}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Marketing Side (Orange Gradient Panel) */}
          <div className="hidden lg:flex flex-1 bg-gradient-to-br from-orange-600 to-orange-900 flex-col justify-center items-center text-white p-10 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
            
            <div className="relative z-10 w-full max-w-lg mb-12 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center mb-6 shadow-2xl shadow-orange-900/50">
                <BrainCircuit className="text-white w-10 h-10" />
              </div>
              <h2 className="text-4xl font-bold text-white leading-tight">
                {language === 'ar' ? 'مستقبل التعليم مدعوم بالذكاء الاصطناعي' : 'The Future of Education Powered by AI'}
              </h2>
            </div>
            
            <div className="relative z-10 w-full max-w-md space-y-4">
              {/* Feature Card 1 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 flex items-center gap-4 transition-transform hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                  <Building size={24} className="text-orange-100" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-0.5">
                    {language === 'ar' ? 'إدارة مركزية' : 'Centralized Management'}
                  </h3>
                  <p className="text-orange-100/80 text-sm">
                    {language === 'ar' ? 'لجميع الأكاديميات والمدارس' : 'For all academies and schools'}
                  </p>
                </div>
              </div>

              {/* Feature Card 2 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 flex items-center gap-4 transition-transform hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                  <BarChart2 size={24} className="text-orange-100" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-0.5">
                    {language === 'ar' ? 'تحليلات ذكية' : 'Smart Analytics'}
                  </h3>
                  <p className="text-orange-100/80 text-sm">
                    {language === 'ar' ? 'قرارات مبنية على بيانات فورية' : 'Data-driven instant decisions'}
                  </p>
                </div>
              </div>

              {/* Feature Card 3 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 flex items-center gap-4 transition-transform hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                  <BookOpen size={24} className="text-orange-100" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-0.5">
                    {language === 'ar' ? 'مناهج مؤتمتة' : 'Automated Curriculums'}
                  </h3>
                  <p className="text-orange-100/80 text-sm">
                    {language === 'ar' ? 'تخطيط دروس مدعوم بالـ AI' : 'AI-powered lesson planning'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // --- DASHBOARD PAGE ---
        <>
          <GlobalSidebar 
            onSpaceSelect={setActiveSpace} 
            activeSpace={activeSpace} 
            isPinned={isSidebarPinned}
            setIsPinned={setIsSidebarPinned}
            language={language}
            onLanguageChange={setLanguage}
            onLogout={handleLogout}
            userRole={userRole || 'student'}
          />
          
          <main className="flex-1 overflow-y-auto bg-[#f8f9fa]">
            <div className={`w-full max-w-[1400px] mx-auto ${activeSpace === 'calendar' ? 'h-full p-4 lg:p-6' : 'p-8 lg:p-10'}`}>
              {activeSpace && activeSpace !== 'subject' && activeSpace !== 'messages' && activeSpace !== 'radar' && activeSpace !== 'roster' && activeSpace !== 'calendar' ? (
                <SpacesView space={activeSpace as 'school' | 'class'} language={language} />
              ) : activeSpace === 'messages' ? (
                <MessagesCenter language={language} />
              ) : activeSpace === 'radar' ? (
                <EarlyWarningRadar language={language} />
              ) : activeSpace === 'roster' ? (
                <ClassRoster language={language} />
              ) : activeSpace === 'calendar' ? (
                <EducationalCalendar language={language} />
              ) : (
                <>
                  <header className="flex justify-between items-start mb-8 relative">
                    <div className="flex flex-col gap-4">
                      <button 
                        onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors w-fit ${language === 'ar' ? 'mr-0' : 'ml-0'}`}
                        type="button"
                      >
                        <Globe size={14} />
                        <span dir="ltr">{language === 'ar' ? 'English' : 'عربي'}</span>
                      </button>
                      <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                          {userRole === 'teacher' ? t.welcomeTeacher : userRole === 'parent' ? t.welcomeParent : t.welcomeStudent}
                        </h1>
                        <p className="text-slate-500 mt-1">
                          {userRole === 'teacher' ? t.teacherSubtitle : userRole === 'parent' ? t.parentSubtitle : t.studentSubtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="text-right hidden md:block">
                        <p className="text-sm font-bold text-slate-800">
                          {userRole === 'teacher' ? t.teacherName : userRole === 'parent' ? t.parentName : t.studentName}
                        </p>
                        <p className="text-xs text-slate-400">
                          {userRole === 'teacher' ? t.teacherRole : userRole === 'parent' ? t.parentRole : t.studentRole}
                        </p>
                      </div>
                      <div className="relative w-12 h-12 rounded-full border-2 border-white shadow-sm overflow-hidden shrink-0">
                        <Image 
                          src={userRole === 'teacher' ? "https://picsum.photos/seed/sarah/100" : userRole === 'parent' ? "https://picsum.photos/seed/david/100" : "https://picsum.photos/seed/alex/100"}
                          alt="Profile" 
                          fill
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </header>

                  {/* Class Filter Bar */}
                  {userRole === 'teacher' && (
                    <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                      {classes.map(cls => (
                        <button
                          key={cls}
                          onClick={() => setActiveFilter(cls)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                            activeFilter === cls 
                              ? 'bg-slate-800 text-white shadow-sm' 
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                        >
                          {cls === 'All Classes' ? t.allClasses : cls}
                        </button>
                      ))}
                    </div>
                  )}

                  <section>
                    <div className="flex justify-between items-end mb-6">
                      <h2 className="text-xl font-bold text-slate-800">{t.yourCourses}</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
                      {filteredCourses.map((course) => (
                        <Link href={`/courses/${course.id}?role=${userRole || 'student'}`} key={course.id} className="group block h-[380px]">
                          <div className="bg-white rounded-3xl border border-slate-100 hover:bg-gray-50 transition-all duration-300 overflow-hidden h-full flex flex-col relative w-full">
                        
                        {/* Pending Grading Badge */}
                        {course.pendingGradingCount > 0 && (
                          <div className="absolute top-3 right-3 z-20 flex items-center justify-center w-7 h-7 bg-rose-500 text-white text-xs font-bold rounded-full shadow-[0_0_15px_rgba(244,63,94,0.5)] animate-pulse">
                            {course.pendingGradingCount}
                          </div>
                        )}

                        {/* Header (60% Height) */}
                        <div className="h-[60%] relative overflow-hidden">
                          <Image 
                            src={course.image} 
                            alt={course.title} 
                            fill 
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
                          
                          {/* Class Tag */}
                          {userRole === 'teacher' && (
                            <div className="absolute top-4 left-4 z-20">
                              <span className="bg-black/30 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider border border-white/10">
                                {course.className}
                              </span>
                            </div>
                          )}

                          {/* Title Overlay */}
                          <div className="absolute bottom-4 left-4 right-4 z-20">
                            <h3 className="text-white font-bold text-lg leading-tight drop-shadow-md">
                              {course.title}
                            </h3>
                          </div>
                        </div>
                        
                        {/* Course Details (40% Height) */}
                        <div className="p-5 flex-1 flex flex-col justify-between bg-white z-20">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                              <Clock size={14} className="shrink-0" />
                              <span>{course.nextDue}</span>
                            </div>
                            
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
                              <div className={`h-full ${course.progressColor} opacity-80`} style={{ width: `${course.progress}%` }}></div>
                            </div>
                            <div className="flex justify-between items-center">
                              <p className="text-xs font-medium text-slate-500">{t.syllabusProgress}</p>
                              <p className="text-xs font-bold text-slate-700">{course.progress}%</p>
                            </div>
                          </div>
                          
                          {userRole === 'teacher' && (
                            <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                              <div className="flex -space-x-2">
                                {[1, 2, 3].map((i) => (
                                  <div key={i} className="relative w-6 h-6 rounded-full border-2 border-slate-100 bg-slate-200 overflow-hidden">
                                    <Image 
                                      src={`https://picsum.photos/seed/${course.id}${i}/50`} 
                                      alt="Student"
                                      fill
                                      className="object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                  </div>
                                ))}
                              </div>
                              <span className="text-xs font-medium text-slate-400">
                                {t.studentsCount}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {/* The Compass Sidebar (Left Sidebar) */}
      {(!activeSpace || activeSpace === 'subject') && (
        <aside className="w-96 h-screen sticky top-0 overflow-y-auto pt-12 px-5 pb-6 border-l border-slate-100 flex flex-col gap-6 flex-shrink-0 bg-slate-50/50">
          <div className="flex items-center gap-2 px-2">
            <Compass className="text-indigo-600" size={22} />
            <h2 className="text-xl font-bold text-slate-800">{language === 'ar' ? 'المهام' : 'To Do'}</h2>
          </div>
          <div className="flex flex-col gap-6">
            {/* 1. Overdue / Cumulative */}
            <div>
              <h3 className="text-sm font-bold text-slate-700 mb-3 px-2 flex items-center gap-2">
                <AlertCircle size={16} className="text-rose-500" />
                Overdue / Cumulative
              </h3>
              <div className="flex flex-col gap-3">
                <div className="bg-rose-100 border border-rose-300 shadow-sm opacity-100 transition-all hover:border-rose-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> Chemistry</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Grading: 12 Lab Reports Pending</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1 font-bold"><AlertCircle size={12}/> 2 Days Overdue</span>
                   </div>
                </div>
                
                <div className="bg-rose-100 border border-rose-300 shadow-sm opacity-100 transition-all hover:border-rose-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> Math</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Review Math Assignments</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1 font-bold"><AlertCircle size={12}/> 1 Day Overdue</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 2. Today */}
            <div>
              <h3 className="text-sm font-bold text-slate-700 mb-3 px-2 flex items-center gap-2">
                <Zap size={16} className="text-amber-500" />
                Today
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              </h3>
              <div className="flex flex-col gap-3">
                <div className="bg-amber-100 border border-amber-300 shadow-sm opacity-100 transition-all hover:border-amber-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> Math</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Monitor Quiz: Advanced Linear Algebra</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1"><Calendar size={12}/> Today</span>
                     <span className="flex items-center gap-1 text-red-500 font-bold"><Clock size={12}/> 🔴 Live Now</span>
                   </div>
                </div>

                <div className="bg-amber-100 border border-amber-300 shadow-sm opacity-100 transition-all hover:border-amber-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> Physics</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Host Live Session</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1"><Calendar size={12}/> Today</span>
                     <span className="flex items-center gap-1"><Clock size={12}/> 2:00 PM</span>
                   </div>
                </div>

                <div className="bg-amber-100 border border-amber-300 shadow-sm opacity-100 transition-all hover:border-amber-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> English</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Grade Literature Essays</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1"><Calendar size={12}/> Today</span>
                     <span className="flex items-center gap-1"><Clock size={12}/> 5:30 PM</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 3. Tomorrow */}
            <div>
              <h3 className="text-sm font-bold text-slate-700 mb-3 px-2 flex items-center gap-2">
                <Sun size={16} className="text-sky-500" />
                Tomorrow
              </h3>
              <div className="flex flex-col gap-3">
                <div className="bg-blue-100 border border-blue-300 shadow-sm opacity-100 transition-all hover:border-blue-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> World History</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Review 25 History Projects</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1"><Calendar size={12}/> Tomorrow</span>
                     <span className="flex items-center gap-1"><Clock size={12}/> 11:59 PM</span>
                   </div>
                </div>
                
                <div className="bg-blue-100 border border-blue-300 shadow-sm opacity-100 transition-all hover:border-blue-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> Chemistry</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Prepare Chemical Reactions Lab</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1"><Calendar size={12}/> Tomorrow</span>
                     <span className="flex items-center gap-1"><Clock size={12}/> 10:00 AM</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 4. Next Week */}
            <div>
              <h3 className="text-sm font-bold text-slate-700 mb-3 px-2 flex items-center gap-2">
                <CalendarRange size={16} className="text-purple-600" />
                Next Week
              </h3>
              <div className="flex flex-col gap-3">
                <div className="bg-purple-100 border border-purple-300 shadow-sm opacity-100 transition-all hover:border-purple-400 rounded-2xl py-2.5 px-3.5 relative cursor-pointer">
                   <div className="flex justify-end mb-1.5">
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/60 text-[10px] font-bold text-slate-600 shadow-sm"><BookOpen size={12}/> All Subjects</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 mb-2 mt-1">Curriculum Planning: Finals Week</h4>
                   <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-700">
                     <span className="flex items-center gap-1"><Calendar size={12}/> Next Thursday</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      )}
      </>
      )}
    </div>
  );
}
