import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {

  Home, Search, Settings, ChevronLeft, Play, Pause,
  Book, SkipBack, SkipForward, Repeat, Headphones,
  Trophy, Flame, ChevronRight, Zap, LogOut, Mail, Lock,
  CheckCircle2, Loader2, Sliders, AlertCircle, Clock,
  Edit3, Trash2, Download, User, Camera, X, Save,
  Bookmark, BookmarkCheck, TrendingUp, Mic, Moon, Sun,
  Share2, Languages, BookOpen, Target, Compass, Heart,
  Feather, Sparkles, Award, Star, Volume2, VolumeX,
  RefreshCw, Copy, Send, Calendar, Eye, EyeOff,
  GraduationCap, Hash, Quote, Radio, Bell, Brain,
  Globe, Activity, BarChart3, List, Plus, Minus
} from 'lucide-react';

// --- Configuration ---
const SUPABASE_URL = "https://zvduudrawsehhebwsdru.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2ZHV1ZHJhd3NlaGhlYndzZHJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1ODk2OTgsImV4cCI6MjA4NzE2NTY5OH0._Nek3qlPwP31vXNyhU3q5oByzd9XAyOD7jIOB69tgFU";
const API_BASE = "https://api.alquran.cloud/v1";
const QURAN_API = "https://api.quran.com/api/v4";

const RECITERS = [
  { id: 'Alafasy_128kbps', name: 'Mishary Alafasy', sub: 'Emotional' },
  { id: 'Abdurrahmaan_As-Sudais_192kbps', name: 'As-Sudais', sub: 'Makkah' },
  { id: 'Minshawi_Murattal_128kbps', name: 'Al-Minshawi', sub: 'Classical' },
  { id: 'Hudhaify_128kbps', name: 'Al-Huzaifi', sub: 'Medina' },
  { id: 'Saood_ash-Shuraym_128kbps', name: 'Shuraym', sub: 'Makkah' },
  { id: 'Maher_AlMuaiqly_128kbps', name: 'Maher Al Muaiqly', sub: 'Makkah' }
];

const TRANSLATIONS = [
  { id: 'ta.tamil', name: 'Tamil', code: 'ta.tamil' },
  { id: 'en.sahih', name: 'English (Sahih)', code: 'en.sahih' },
  { id: 'en.asad', name: 'English (Asad)', code: 'en.asad' },
  { id: 'fr.hamidullah', name: 'French', code: 'fr.hamidullah' },
  { id: 'es.cortes', name: 'Spanish', code: 'es.cortes' },
  { id: 'ur.jalandhry', name: 'Urdu', code: 'ur.jalandhry' },
  { id: 'id.indonesian', name: 'Indonesian', code: 'id.indonesian' },
  { id: 'tr.diyanet', name: 'Turkish', code: 'tr.diyanet' }
];

const AWARDS = [
  { id: 'first_step', title: 'First Step', desc: 'Read 1 Ayah', icon: <Zap className="text-yellow-500" /> },
  { id: 'streak_3', title: 'Consistency', desc: '3 Day Streak', icon: <Flame className="text-orange-500" /> },
  { id: 'surah_master', title: 'Surah Master', desc: 'Complete 1 Surah', icon: <Trophy className="text-purple-500" /> },
  { id: 'night_owl', title: 'Night Owl', desc: 'Read after 10 PM', icon: <Clock className="text-blue-500" /> },
  { id: 'scholar', title: 'Scholar', desc: 'Read 100 Ayahs', icon: <GraduationCap className="text-indigo-500" /> },
  { id: 'tasbeeh_master', title: 'Tasbeeh Master', desc: '1000 Tasbeehs', icon: <Star className="text-pink-500" /> },
  { id: 'memorizer', title: 'Memorizer', desc: 'Complete Memorization Mode', icon: <Brain className="text-cyan-500" /> },
  { id: 'explorer', title: 'Explorer', desc: 'Read 10 Surahs', icon: <Compass className="text-teal-500" /> },
  { id: 'devoted', title: 'Devoted', desc: '7 Day Streak', icon: <Flame className="text-red-500" /> },
  { id: 'reflector', title: 'Reflector', desc: 'Write 5 Reflections', icon: <Feather className="text-amber-500" /> }
];

const DUAS = [
  { id: 1, category: 'Morning', arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ', translation: 'We have reached the morning and at this very time unto Allah belongs all sovereignty.' },
  { id: 2, category: 'Evening', arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ', translation: 'We have reached the evening and at this very time unto Allah belongs all sovereignty.' },
  { id: 3, category: 'Sleep', arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', translation: 'In Your name O Allah, I live and die.' },
  { id: 4, category: 'Waking', arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', translation: 'All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.' },
  { id: 5, category: 'Food', arabic: 'بِسْمِ اللَّهِ', translation: 'In the name of Allah.' },
  { id: 6, category: 'Protection', arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', translation: 'I seek refuge in the perfect words of Allah from the evil of what He has created.' },
  { id: 7, category: 'Travel', arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ', translation: 'Glory be to the One who has placed this at our service, for we would never have been capable of doing it ourselves.' },
  { id: 8, category: 'Gratitude', arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ', translation: 'All praise is for Allah, by Whose Grace good deeds are completed.' }
];

const NAMES_OF_ALLAH = [
  { num: 1, arabic: 'الرَّحْمَنُ', translit: 'Ar-Rahman', meaning: 'The Most Gracious' },
  { num: 2, arabic: 'الرَّحِيمُ', translit: 'Ar-Raheem', meaning: 'The Most Merciful' },
  { num: 3, arabic: 'الْمَلِكُ', translit: 'Al-Malik', meaning: 'The King' },
  { num: 4, arabic: 'الْقُدُّوسُ', translit: 'Al-Quddus', meaning: 'The Most Sacred' },
  { num: 5, arabic: 'السَّلَامُ', translit: 'As-Salaam', meaning: 'The Source of Peace' },
  { num: 6, arabic: 'الْمُؤْمِنُ', translit: 'Al-Mu\'min', meaning: 'The Guarantor of Security' },
  { num: 7, arabic: 'الْمُهَيْمِنُ', translit: 'Al-Muhaymin', meaning: 'The Guardian' },
  { num: 8, arabic: 'الْعَزِيزُ', translit: 'Al-\'Azeez', meaning: 'The Almighty' },
  { num: 9, arabic: 'الْجَبَّارُ', translit: 'Al-Jabbar', meaning: 'The Compeller' },
  { num: 10, arabic: 'الْمُتَكَبِّرُ', translit: 'Al-Mutakabbir', meaning: 'The Supreme' },
  { num: 11, arabic: 'الْخَالِقُ', translit: 'Al-Khaaliq', meaning: 'The Creator' },
  { num: 12, arabic: 'الْبَارِئُ', translit: 'Al-Baari\'', meaning: 'The Maker' },
  { num: 13, arabic: 'الْمُصَوِّرُ', translit: 'Al-Musawwir', meaning: 'The Shaper' },
  { num: 14, arabic: 'الْغَفَّارُ', translit: 'Al-Ghaffaar', meaning: 'The Great Forgiver' },
  { num: 15, arabic: 'الْقَهَّارُ', translit: 'Al-Qahhaar', meaning: 'The All-Prevailing' },
  { num: 16, arabic: 'الْوَهَّابُ', translit: 'Al-Wahhaab', meaning: 'The Supreme Bestower' },
  { num: 17, arabic: 'الرَّزَّاقُ', translit: 'Ar-Razzaaq', meaning: 'The Provider' },
  { num: 18, arabic: 'الْفَتَّاحُ', translit: 'Al-Fattaah', meaning: 'The Supreme Opener' },
  { num: 19, arabic: 'اَلْعَلِيْمُ', translit: 'Al-\'Aleem', meaning: 'The All-Knowing' },
  { num: 20, arabic: 'الْقَابِضُ', translit: 'Al-Qaabid', meaning: 'Withholder' }
];

const HADITHS = [
  { text: 'The best among you are those who learn the Quran and teach it.', source: 'Sahih al-Bukhari' },
  { text: 'Whoever reads a letter from the Book of Allah, he will have a reward. And that reward will be multiplied by ten.', source: 'At-Tirmidhi' },
  { text: 'Recite the Quran, for it will come as an intercessor for its reciters on the Day of Resurrection.', source: 'Sahih Muslim' },
  { text: 'The one who is proficient in the Quran is associated with noble, obedient angels.', source: 'Sahih Muslim' },
  { text: 'Read the Quran, for verily it will come on the Day of Standing as an intercessor for its companion.', source: 'Sahih Muslim' },
  { text: 'The hearts rust just as iron rusts. When asked how to polish them: Recitation of Quran.', source: 'Bayhaqi' }
];

export default function App() {
  // --- Auth & System ---
  const [supabase, setSupabase] = useState(null);
  const [session, setSession] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [isClientReady, setIsClientReady] = useState(false);

  // --- UI State ---
  const [view, setView] = useState('home');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem('quran_theme') || 'light');
  const [language, setLanguage] = useState(localStorage.getItem('quran_lang') || 'ta.tamil');
  const [secondaryTranslation, setSecondaryTranslation] = useState(localStorage.getItem('quran_lang2') || 'en.sahih');
  const [showTranslationPicker, setShowTranslationPicker] = useState(false);
  const [selectedReciter, setSelectedReciter] = useState(
    JSON.parse(localStorage.getItem('quran_reciter')) || RECITERS[0]
  );
  const [showReciterPicker, setShowReciterPicker] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [saveStatus, setSaveStatus] = useState(null);

  // --- Reading Mode ---
  const [readingMode, setReadingMode] = useState('normal'); // normal, memorize, wordbyword
  const [showTafsir, setShowTafsir] = useState(false);
  const [tafsirText, setTafsirText] = useState('');
  const [fontSize, setFontSize] = useState(100);

  // --- Data & Progress ---
  const [surahs, setSurahs] = useState([]);
  const [readingSurah, setReadingSurah] = useState(null);
  const [ayahs, setAyahs] = useState([]);
  const [userStats, setUserStats] = useState(() => JSON.parse(localStorage.getItem('quran_stats')) || {
    totalAyahs: 0,
    streak: 1,
    lastRead: null,
    unlockedAwards: ['first_step'],
    completedSurahs: [],
    bookmarks: [],
    dailyGoal: 10,
    readToday: 0,
    readingHistory: [],
    level: 1,
    xp: 0,
    reflections: [],
    tasbeehCount: 0,
    lastPrayer: null,
    duasRead: 0
  });

  // --- Profile State ---
  const [profile, setProfile] = useState(() => JSON.parse(localStorage.getItem('q_profile')) || {
    displayName: '',
    bio: 'Seeker of knowledge',
    location: '',
    avatarSeed: Math.random().toString(36).substring(7),
    customAvatar: null
  });
  const fileInputRef = useRef(null);

  // --- Audio State ---
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRepeat, setIsRepeat] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showMiniPlayer, setShowMiniPlayer] = useState(false);
  const audioRef = useRef(null);

  // --- Tasbeeh State ---
  const [tasbeehTarget, setTasbeehTarget] = useState(33);
  const [tasbeehCount, setTasbeehCount] = useState(0);
  const [tasbeehPhrase, setTasbeehPhrase] = useState('سُبْحَانَ اللَّهِ');
  const [tasbeehPhraseTranslation, setTasbeehPhraseTranslation] = useState('Glory be to Allah');

  // --- Features ---
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [qiblaDirection, setQiblaDirection] = useState(null);
  const [hadith, setHadith] = useState(HADITHS[0]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const [journalEntry, setJournalEntry] = useState('');
  const [selectedDuaCategory, setSelectedDuaCategory] = useState('All');
  const [memorizedWords, setMemorizedWords] = useState(new Set());

  // --- Initialization ---
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.async = true;
    script.onload = () => {
      if (window.supabase) {
        const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        setSupabase(client);
        client.auth.getSession().then(({ data: { session: cur } }) => {
          setSession(cur);
          setIsClientReady(true);
        });
        client.auth.onAuthStateChange((_, s) => setSession(s));
      }
    };
    document.body.appendChild(script);
    audioRef.current = new Audio();
    audioRef.current.preload = "auto";
    fetchSurahs();
    fetchDailyHadith();
    checkStreak();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  // Save stats
  useEffect(() => {
    localStorage.setItem('quran_stats', JSON.stringify(userStats));
    // Check awards
    checkAwards();
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem('quran_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('quran_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('quran_lang2', secondaryTranslation);
  }, [secondaryTranslation]);

  // --- Keyboard Shortcuts ---
  useEffect(() => {
    const handleKey = (e) => {
      if (view !== 'reading') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ') { e.preventDefault(); setIsPlaying(p => !p); }
      if (e.key === 'b') toggleBookmark();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [view, currentIndex, isPlaying]);

  // --- Helper Functions ---
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const triggerHaptic = () => {
    if (window.navigator.vibrate) window.navigator.vibrate(10);
  };

  const addXP = (amount) => {
    setUserStats(prev => {
      let newXP = prev.xp + amount;
      let newLevel = prev.level;
      const xpNeeded = newLevel * 100;
      if (newXP >= xpNeeded) {
        newXP -= xpNeeded;
        newLevel += 1;
        showToast(`Level Up! You're now Level ${newLevel}!`, 'success');
      }
      return { ...prev, xp: newXP, level: newLevel };
    });
  };

  const checkStreak = () => {
    const lastRead = userStats.lastRead?.date;
    const today = new Date().toDateString();
    if (!lastRead) return;
    const lastDate = new Date(lastRead).toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (lastDate !== today && lastDate !== yesterday) {
      setUserStats(prev => ({ ...prev, streak: 1, readToday: 0 }));
    } else if (lastDate === today && userStats.readToday === 0) {
      // already reset if first read
    }
  };

  const checkAwards = () => {
    const newAwards = [];
    if (userStats.totalAyahs >= 100 && !userStats.unlockedAwards.includes('scholar')) newAwards.push('scholar');
    if (userStats.streak >= 3 && !userStats.unlockedAwards.includes('streak_3')) newAwards.push('streak_3');
    if (userStats.streak >= 7 && !userStats.unlockedAwards.includes('devoted')) newAwards.push('devoted');
    if (userStats.completedSurahs.length >= 1 && !userStats.unlockedAwards.includes('surah_master')) newAwards.push('surah_master');
    if (userStats.completedSurahs.length >= 10 && !userStats.unlockedAwards.includes('explorer')) newAwards.push('explorer');
    if (userStats.tasbeehCount >= 1000 && !userStats.unlockedAwards.includes('tasbeeh_master')) newAwards.push('tasbeeh_master');
    if (userStats.reflections?.length >= 5 && !userStats.unlockedAwards.includes('reflector')) newAwards.push('reflector');
    if (new Date().getHours() >= 22 && !userStats.unlockedAwards.includes('night_owl')) newAwards.push('night_owl');
    if (newAwards.length > 0) {
      setUserStats(prev => ({
        ...prev,
        unlockedAwards: [...new Set([...prev.unlockedAwards, ...newAwards])]
      }));
    }
  };

  const fetchSurahs = async () => {
    try {
      const res = await fetch(`${API_BASE}/surah`);
      const data = await res.json();
      setSurahs(data.data);
    } catch (e) { console.error("API Error", e); }
  };

  const fetchDailyHadith = () => {
    const dayIndex = new Date().getDate() % HADITHS.length;
    setHadith(HADITHS[dayIndex]);
  };

  const fetchPrayerTimes = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation not supported', 'error');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        try {
          const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=2`);
          const data = await res.json();
          setPrayerTimes(data.data.timings);
          calculateQibla(latitude, longitude);
        } catch (e) {
          showToast('Failed to fetch prayer times', 'error');
        } finally {
          setLoading(false);
        }
      },
      () => showToast('Location permission denied', 'error')
    );
  };

  const calculateQibla = (lat, lng) => {
    const meccaLat = 21.4225;
    const meccaLng = 39.8262;
    const latRad = lat * Math.PI / 180;
    const lngRad = lng * Math.PI / 180;
    const meccaLatRad = meccaLat * Math.PI / 180;
    const meccaLngRad = meccaLng * Math.PI / 180;
    const y = Math.sin(meccaLngRad - lngRad);
    const x = Math.cos(latRad) * Math.tan(meccaLatRad) - Math.sin(latRad) * Math.cos(meccaLngRad - lngRad);
    let qibla = Math.atan2(y, x) * 180 / Math.PI;
    if (qibla < 0) qibla += 360;
    setQiblaDirection(qibla);
  };

  // --- Auth Handlers ---
  const handleAuth = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError(null);
    try {
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user && !data.session) setAuthError("Please check your email to verify your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) { setAuthError(err.message); }
    finally { setAuthLoading(false); }
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
      setView('home');
      setSession(null);
    }
  };

  // --- Reading Logic ---
  const startSurah = async (surah, resumeIndex = 0) => {
    triggerHaptic();
    setLoading(true);
    setIsPlaying(false);
    try {
      const [trans, text, trans2] = await Promise.all([
        fetch(`${API_BASE}/surah/${surah.number}/${language}`).then(r => r.json()),
        fetch(`${API_BASE}/surah/${surah.number}/quran-uthmani`).then(r => r.json()),
        fetch(`${API_BASE}/surah/${surah.number}/${secondaryTranslation}`).then(r => r.json())
      ]);
      const combined = trans.data.ayahs.map((a, i) => ({
        ...a,
        text: text.data.ayahs[i].text,
        translation: a.text,
        translation2: trans2.data.ayahs[i].text
      }));
      setAyahs(combined);
      setReadingSurah(surah);
      setCurrentIndex(resumeIndex);
      setView('reading');
      setIsPlaying(true);
      setMemorizedWords(new Set());

      setUserStats(prev => ({
        ...prev,
        lastRead: { surah, index: resumeIndex, date: new Date().toISOString() },
        readingHistory: [...(prev.readingHistory || []), {
          surah: surah.englishName,
          surahNum: surah.number,
          date: new Date().toISOString()
        }].slice(-50)
      }));
      addXP(5);
    } catch (err) {
      console.error("Failed to load session", err);
      showToast('Failed to load surah', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < ayahs.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setUserStats(prev => ({
        ...prev,
        totalAyahs: prev.totalAyahs + 1,
        readToday: prev.readToday + 1,
        lastRead: { ...prev.lastRead, index: nextIdx }
      }));
      addXP(2);
    } else {
      setIsPlaying(false);
      if (!userStats.completedSurahs.includes(readingSurah.number)) {
        setUserStats(prev => ({
          ...prev,
          completedSurahs: [...prev.completedSurahs, readingSurah.number]
        }));
        showToast(`Completed ${readingSurah.englishName}! 🎉`, 'success');
        addXP(50);
      }
    }
  };

  const toggleBookmark = () => {
    triggerHaptic();
    const currentAyah = ayahs[currentIndex];
    const isBookmarked = userStats.bookmarks?.find(b => b.number === currentAyah.number);
    setUserStats(prev => ({
      ...prev,
      bookmarks: isBookmarked
        ? prev.bookmarks.filter(b => b.number !== currentAyah.number)
        : [...(prev.bookmarks || []), {
          ...currentAyah,
          surahName: readingSurah.englishName,
          surahNum: readingSurah.number,
          timestamp: Date.now()
        }]
    }));
    showToast(isBookmarked ? 'Bookmark removed' : 'Bookmarked! ✨');
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const fetchTafsir = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://api.quran-tafseer.com/tafsir/${readingSurah.number}/${ayahs[currentIndex].numberInSurah}`);
      const data = await res.json();
      setTafsirText(data.text || 'Tafsir not available for this verse.');
      setShowTafsir(true);
    } catch (e) {
      setTafsirText('Tafsir temporarily unavailable. Please try again later.');
      setShowTafsir(true);
    } finally {
      setLoading(false);
    }
  };

  const shareVerse = async () => {
    const ayah = ayahs[currentIndex];
    const text = `"${ayah.translation}"\n\n— ${readingSurah.englishName} ${readingSurah.number}:${ayah.numberInSurah}\n\nShared via Quranly Pro`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        showToast('Shared successfully!');
      } catch (e) {}
    } else {
      navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!');
    }
  };

  const saveReflection = () => {
    if (!journalEntry.trim()) return;
    const ayah = ayahs[currentIndex];
    setUserStats(prev => ({
      ...prev,
      reflections: [...(prev.reflections || []), {
        id: Date.now(),
        surahName: readingSurah.englishName,
        ayahNum: ayah.numberInSurah,
        text: journalEntry,
        date: new Date().toISOString()
      }]
    }));
    setJournalEntry('');
    setShowJournal(false);
    showToast('Reflection saved! ✍️');
    addXP(10);
  };

  // --- Audio Engine ---
  useEffect(() => {
    if (!audioRef.current || ayahs.length === 0 || !readingSurah) return;
    const surahNum = String(readingSurah.number).padStart(3, '0');
    const ayahNumInSurah = String(ayahs[currentIndex].numberInSurah).padStart(3, '0');
    const audioUrl = `https://everyayah.com/data/${selectedReciter.id}/${surahNum}${ayahNumInSurah}.mp3`;

    if (audioRef.current.src !== audioUrl) {
      audioRef.current.src = audioUrl;
      audioRef.current.load();
    }

    audioRef.current.playbackRate = playbackSpeed;
    audioRef.current.muted = isMuted;

    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }

    const onEnded = () => isRepeat ? (audioRef.current.currentTime = 0, audioRef.current.play()) : handleNext();
    const onTimeUpdate = () => {
      if (audioRef.current.duration) {
        setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
      }
    };

    const audioObj = audioRef.current;
    audioObj.addEventListener('ended', onEnded);
    audioObj.addEventListener('timeupdate', onTimeUpdate);
    return () => {
      audioObj.removeEventListener('ended', onEnded);
      audioObj.removeEventListener('timeupdate', onTimeUpdate);
    };
  }, [currentIndex, ayahs, isPlaying, selectedReciter, isRepeat, playbackSpeed, readingSurah, isMuted]);

  // --- Tasbeeh ---
  const handleTasbeeh = () => {
    triggerHaptic();
    const newCount = tasbeehCount + 1;
    setTasbeehCount(newCount);
    setUserStats(prev => ({ ...prev, tasbeehCount: prev.tasbeehCount + 1 }));
    addXP(1);
    if (newCount >= tasbeehTarget) {
      showToast(`${tasbeehTarget} completed! MashaAllah! ✨`, 'success');
    }
  };

  const resetTasbeeh = () => {
    setTasbeehCount(0);
  };

  // --- Profile Functions ---
  const handleAvatarChange = () => {
    setProfile(p => ({ ...p, avatarSeed: Math.random().toString(36).substring(7), customAvatar: null }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(p => ({ ...p, customAvatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const saveProfileData = () => {
    triggerHaptic();
    setSaveStatus('saving');
    localStorage.setItem('q_profile', JSON.stringify(profile));
    setTimeout(() => {
      setSaveStatus('saved');
      showToast('Profile saved!');
      setTimeout(() => setSaveStatus(null), 2000);
    }, 800);
  };

  const wipeAllData = () => {
    if (confirm("Are you sure? This will delete all progress, stats, and settings locally.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ userStats, profile }));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "quranly_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    showToast('Backup downloaded!');
  };

  const getAvatarSrc = () => {
    if (profile.customAvatar) return profile.customAvatar;
    return `https://api.dicebear.com/7.x/bottts/svg?seed=${profile.avatarSeed}`;
  };

  // --- Memos ---
  const filteredSurahs = useMemo(() => {
    return surahs.filter(s =>
      s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.number.toString() === searchQuery ||
      s.englishNameTranslation?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [surahs, searchQuery]);

  const filteredDuas = useMemo(() => {
    if (selectedDuaCategory === 'All') return DUAS;
    return DUAS.filter(d => d.category === selectedDuaCategory);
  }, [selectedDuaCategory]);

  const progressPercentage = Math.min((userStats.readToday / userStats.dailyGoal) * 100, 100);
  const levelProgress = Math.min((userStats.xp / (userStats.level * 100)) * 100, 100);

  const suggestedSurahs = useMemo(() => {
    if (!surahs.length) return [];
    if (userStats.lastRead) {
      const nextNum = userStats.lastRead.surah.number + 1;
      const next = surahs.find(s => s.number === nextNum);
      const randoms = surahs.filter(s => s.number !== nextNum).sort(() => 0.5 - Math.random()).slice(0, 2);
      return next ? [next, ...randoms] : randoms.slice(0, 3);
    }
    return surahs.filter(s => [1, 18, 36, 67].includes(s.number));
  }, [surahs, userStats.lastRead]);

  // --- Loading State ---
  if (!isClientReady) return (
    <div className="h-screen bg-[#042F2C] flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-full animate-ping" />
          <div className="relative w-24 h-24 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
            <Book className="text-[#D4AF37] animate-pulse" size={40} />
          </div>
        </div>
        <p className="text-[#D4AF37] font-black tracking-widest uppercase text-xs">Loading Sanctuary...</p>
      </div>
    </div>
  );

  // --- Auth Screen ---
  if (!session) {
    return (
      <div className="w-full min-h-screen bg-[#042F2C] flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] -ml-48 -mb-48" />
        <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10 shadow-2xl">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-[#D4AF37] rounded-3xl flex items-center justify-center shadow-2xl rotate-3">
              <Book size={40} className="text-[#042F2C]" />
            </div>
          </div>
          <h1 className="text-4xl font-black text-white text-center mb-2 tracking-tighter">Quranly <span className="text-[#D4AF37]">Pro</span></h1>
          <p className="text-white/40 text-center mb-10 text-xs uppercase tracking-widest font-bold">Your Spiritual Companion</p>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 text-white outline-none focus:border-[#D4AF37] transition-all" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 text-white outline-none focus:border-[#D4AF37] transition-all" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {authError && <div className="flex gap-2 items-center text-red-400 text-xs font-bold justify-center"><AlertCircle size={14} />{authError}</div>}
            <button disabled={authLoading} className="w-full bg-[#D4AF37] text-[#042F2C] py-5 rounded-2xl font-black shadow-xl hover:bg-[#c9a632] active:scale-95 transition-all">
              {authLoading ? <Loader2 className="animate-spin mx-auto" /> : authMode === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <button onClick={() => setAuthMode(m => m === 'login' ? 'signup' : 'login')} className="w-full mt-6 text-white/40 text-[10px] font-black uppercase tracking-widest hover:text-[#D4AF37] transition-colors">
            {authMode === 'login' ? "Don't have an account? Join Now" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    );
  }

  // --- Main App ---
  return (
    <div className={`flex w-full min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-[#021514] text-white' : 'bg-[#F8FBFA] text-emerald-950'}`}>
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 h-screen fixed left-0 top-0 border-r border-emerald-100 dark:border-white/5 flex-col p-8 z-[100] bg-white dark:bg-[#021514]">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center shadow-lg">
            <Book size={20} className="text-[#042F2C]" />
          </div>
          <span className="font-black text-xl tracking-tighter">Quranly <span className="text-[#D4AF37]">Pro</span></span>
        </div>

        {/* Level Badge */}
        <div className="mb-8 p-4 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-2xl border border-[#D4AF37]/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Level {userStats.level}</span>
            <span className="text-[10px] font-black text-[#D4AF37]">{userStats.xp}/{userStats.level * 100} XP</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#D4AF37] to-yellow-400 transition-all duration-1000" style={{ width: `${levelProgress}%` }} />
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'home', icon: Home, label: 'Dashboard' },
            { id: 'explore', icon: Search, label: 'Library' },
            { id: 'awards', icon: Bookmark, label: 'Bookmarks' },
            { id: 'tasbeeh', icon: Hash, label: 'Tasbeeh' },
            { id: 'prayer', icon: Bell, label: 'Prayer Times' },
            { id: 'duas', icon: Heart, label: 'Duas' },
            { id: 'names', icon: Sparkles, label: '99 Names' },
            { id: 'settings', icon: User, label: 'Profile' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { triggerHaptic(); setView(tab.id); }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all font-bold text-sm ${view === tab.id ? 'bg-[#042F2C] text-[#D4AF37]' : 'hover:bg-emerald-50 dark:hover:bg-white/5 opacity-60 hover:opacity-100'}`}
            >
              <tab.icon size={20} fill={view === tab.id ? 'currentColor' : 'none'} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto p-6 bg-emerald-50 dark:bg-white/5 rounded-3xl border border-emerald-100 dark:border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <Flame size={18} className="text-orange-500" fill="currentColor" />
            <span className="font-black text-xs text-orange-500">{userStats.streak} Day Streak</span>
          </div>
          <div className="h-1.5 w-full bg-white dark:bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#D4AF37]" style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col lg:ml-72 min-h-screen relative overflow-x-hidden ${view === 'reading' ? 'pb-0' : 'pb-32 lg:pb-0'}`}>
        {/* Desktop Header */}
        {view !== 'reading' && (
          <header className="hidden lg:flex sticky top-0 bg-white/80 dark:bg-[#021514]/80 backdrop-blur-xl px-10 py-6 items-center justify-between z-[90] border-b border-emerald-100 dark:border-white/5">
            <h2 className="text-2xl font-black capitalize tracking-tight">
              {view === 'home' ? 'Overview' : view === 'tasbeeh' ? 'Tasbeeh Counter' : view === 'prayer' ? 'Prayer Times' : view === 'names' ? 'Names of Allah' : view === 'duas' ? 'Daily Duas' : view}
            </h2>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-white/5 flex items-center justify-center hover:scale-105 transition-transform">
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <div className="text-right">
                  <p className="text-[10px] font-black opacity-30 uppercase tracking-widest">Logged in as</p>
                  <p className="font-bold text-sm">{profile.displayName || session.user.email}</p>
                </div>
                <button onClick={() => setView('settings')} className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#D4AF37]/20 hover:scale-105 transition-transform">
                  <img src={getAvatarSrc()} alt="avatar" className="w-full h-full object-cover bg-[#042F2C]" />
                </button>
              </div>
            </div>
          </header>
        )}

        {/* === HOME VIEW === */}
        {view === 'home' && (
          <div className="animate-in fade-in p-6 lg:p-12 max-w-7xl mx-auto w-full">
            <header className="flex lg:hidden justify-between items-center mb-8 pt-6">
              <div>
                <p className="text-[10px] font-black opacity-40 uppercase tracking-[0.2em] mb-1">Assalamu Alaikum</p>
                <h2 className="text-3xl font-black tracking-tighter">{profile.displayName || session.user.email.split('@')[0]}</h2>
              </div>
              <button onClick={() => setView('settings')} className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#D4AF37]/20 shadow-lg">
                <img src={getAvatarSrc()} alt="avatar" className="w-full h-full object-cover bg-[#042F2C]" />
              </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Main Column */}
              <div className="lg:col-span-8 space-y-8">
                {/* Hero - Continue Reading */}
                <div className="bg-[#042F2C] rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl group min-h-[300px] flex flex-col justify-center">
                  <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform duration-1000"><Book size={200} /></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black mb-4 flex items-center gap-3">
                      <Clock size={24} className="text-[#D4AF37]" /> Continued Reading
                    </h3>
                    {userStats.lastRead ? (
                      <div className="mb-10">
                        <p className="text-[#D4AF37] font-black text-5xl tracking-tighter mb-2">{userStats.lastRead.surah.englishName}</p>
                        <p className="text-white/40 text-sm font-bold uppercase tracking-[0.2em]">Ayah {userStats.lastRead.index + 1} of {userStats.lastRead.surah.numberOfAyahs}</p>
                      </div>
                    ) : <p className="mb-10 text-white/40 text-lg">No recent activity detected. Start your journey today.</p>}

                    <button
                      onClick={() => userStats.lastRead ? startSurah(userStats.lastRead.surah, userStats.lastRead.index) : setView('explore')}
                      className="bg-[#D4AF37] text-[#042F2C] px-10 py-5 rounded-[2rem] font-black flex items-center gap-3 hover:bg-[#c9a632] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] active:scale-95 transition-all w-fit"
                    >
                      <Play size={20} fill="currentColor" /> {userStats.lastRead ? 'Continue Reading' : 'Browse Library'}
                    </button>
                  </div>
                </div>

                {/* Hadith of the Day */}
                <div className="p-8 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-white/5 dark:to-white/[0.02] rounded-[3rem] border border-emerald-100 dark:border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Quote className="text-[#D4AF37]" size={24} />
                    <h4 className="font-black text-xs uppercase tracking-widest opacity-40">Hadith of the Day</h4>
                  </div>
                  <p className="text-xl font-medium italic leading-relaxed mb-4">"{hadith.text}"</p>
                  <p className="text-xs font-black opacity-40 uppercase tracking-widest">— {hadith.source}</p>
                </div>

                {/* Quick Actions Grid */}
                <div>
                  <h4 className="font-black text-2xl tracking-tight mb-6">Quick Actions</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button onClick={() => setView('tasbeeh')} className="p-6 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-3xl hover:border-[#D4AF37] hover:shadow-lg transition-all text-center">
                      <Hash className="text-pink-500 mx-auto mb-2" size={28} />
                      <p className="font-black text-xs">Tasbeeh</p>
                    </button>
                    <button onClick={() => { setView('prayer'); fetchPrayerTimes(); }} className="p-6 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-3xl hover:border-[#D4AF37] hover:shadow-lg transition-all text-center">
                      <Bell className="text-emerald-500 mx-auto mb-2" size={28} />
                      <p className="font-black text-xs">Prayer Times</p>
                    </button>
                    <button onClick={() => setView('duas')} className="p-6 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-3xl hover:border-[#D4AF37] hover:shadow-lg transition-all text-center">
                      <Heart className="text-red-500 mx-auto mb-2" size={28} />
                      <p className="font-black text-xs">Daily Duas</p>
                    </button>
                    <button onClick={() => setView('names')} className="p-6 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-3xl hover:border-[#D4AF37] hover:shadow-lg transition-all text-center">
                      <Sparkles className="text-purple-500 mx-auto mb-2" size={28} />
                      <p className="font-black text-xs">99 Names</p>
                    </button>
                  </div>
                </div>

                {/* Continue Your Journey */}
                <div>
                  <h4 className="font-black text-2xl tracking-tight mb-6">Continue Your Journey</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {suggestedSurahs.map(s => (
                      <button key={s.number} onClick={() => startSurah(s)} className="p-8 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-[2.5rem] group hover:border-[#D4AF37] hover:shadow-xl transition-all text-left">
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-white/10 flex items-center justify-center font-black text-xs group-hover:bg-[#042F2C] group-hover:text-[#D4AF37] transition-all shadow-sm">{s.number}</div>
                          <ChevronRight size={20} className="opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </div>
                        <p className="font-black text-lg mb-1">{s.englishName}</p>
                        <p className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em]">{s.numberOfAyahs} Ayahs • {s.revelationType}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-4 space-y-8">
                <div className="p-8 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-[3rem] shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-black text-lg mb-1 flex items-center gap-2">Daily Goal</h4>
                      <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{userStats.readToday} / {userStats.dailyGoal} Ayahs read</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                      <TrendingUp size={24} />
                    </div>
                  </div>
                  <div className="h-3 w-full bg-emerald-100/30 dark:bg-white/5 rounded-full overflow-hidden mb-6">
                    <div className="h-full bg-[#D4AF37] transition-all duration-1000 ease-out rounded-full shadow-[0_0_15px_rgba(212,175,55,0.3)]" style={{ width: `${progressPercentage}%` }} />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 p-4 bg-emerald-50 dark:bg-white/5 rounded-2xl text-center">
                      <p className="text-[10px] font-black opacity-30 uppercase mb-1">Streak</p>
                      <p className="text-xl font-black text-orange-500">{userStats.streak}d</p>
                    </div>
                    <div className="flex-1 p-4 bg-emerald-50 dark:bg-white/5 rounded-2xl text-center">
                      <p className="text-[10px] font-black opacity-30 uppercase mb-1">Total</p>
                      <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">{userStats.totalAyahs}</p>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="p-8 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-[3rem]">
                  <h4 className="font-black text-lg tracking-tight mb-6">Achievements</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {AWARDS.slice(0, 6).map(a => (
                      <div key={a.id} className={`p-4 rounded-2xl border transition-all ${userStats.unlockedAwards.includes(a.id) ? 'bg-emerald-50 dark:bg-[#042F2C]/40 border-emerald-100 dark:border-white/5' : 'opacity-20 border-transparent grayscale'}`}>
                        <div className="mb-2 scale-110">{a.icon}</div>
                        <p className="font-black text-[10px] mb-0.5">{a.title}</p>
                        <p className="text-[8px] font-bold opacity-40 leading-tight">{a.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === EXPLORE / LIBRARY === */}
        {view === 'explore' && (
          <div className="p-6 lg:p-12 animate-in slide-in-from-right max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Library</h2>
              <div className="relative group w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:text-[#D4AF37] group-focus-within:opacity-100 transition-all" size={20} />
                <input
                  type="text"
                  placeholder="Search by Surah name or number..."
                  className="w-full bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-[2rem] py-4 pl-12 pr-6 text-sm font-bold outline-none focus:border-[#D4AF37] focus:shadow-xl transition-all"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredSurahs.map(s => (
                <button key={s.number} onClick={() => startSurah(s)} className="w-full p-8 rounded-[2.5rem] bg-white dark:bg-white/5 flex items-center justify-between group active:scale-[0.98] transition-all border border-emerald-100 dark:border-white/10 hover:border-[#D4AF37] hover:shadow-xl">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-white/10 flex items-center justify-center font-black text-sm group-hover:bg-[#042F2C] group-hover:text-[#D4AF37] transition-all">
                      {userStats.completedSurahs.includes(s.number) ? <CheckCircle2 className="text-[#D4AF37]" size={24} /> : s.number}
                    </div>
                    <div className="text-left">
                      <p className="font-black text-xl mb-1">{s.englishName}</p>
                      <p className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em]">{s.numberOfAyahs} Ayahs • {s.revelationType}</p>
                    </div>
                  </div>
                  <p className="text-3xl font-arabic opacity-10 group-hover:opacity-100 transition-opacity">{s.name}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* === BOOKMARKS === */}
        {view === 'awards' && (
          <div className="p-6 lg:p-12 animate-in fade-in max-w-4xl mx-auto w-full">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-12">Your Bookmarks</h2>
            <div className="space-y-4">
              {userStats.bookmarks?.length > 0 ? (
                userStats.bookmarks.map(b => (
                  <div key={b.number} className="bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-emerald-100 dark:border-white/10 flex items-center justify-between hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-emerald-50 dark:bg-white/10 rounded-2xl flex items-center justify-center text-[#D4AF37]"><Bookmark size={24} fill="currentColor" /></div>
                      <div>
                        <p className="font-black text-xl mb-1">{b.surahName}</p>
                        <p className="text-[10px] font-bold opacity-30 uppercase tracking-widest">Saved Ayah {b.numberInSurah}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => startSurah({ number: b.surahNum, englishName: b.surahName }, b.numberInSurah - 1)} className="w-14 h-14 bg-[#D4AF37] text-[#042F2C] rounded-2xl flex items-center justify-center hover:scale-105 active:scale-90 transition-all shadow-md"><Play size={24} fill="currentColor" /></button>
                      <button onClick={() => setUserStats(prev => ({ ...prev, bookmarks: prev.bookmarks.filter(bm => bm.number !== b.number) }))} className="w-14 h-14 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"><Trash2 size={24} /></button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-24 bg-white dark:bg-white/5 rounded-[3rem] border border-emerald-100 dark:border-white/10 opacity-30">
                  <Bookmark size={48} className="mx-auto mb-4" />
                  <p className="text-lg font-black tracking-tight">Your bookmarks will appear here</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === TASBEEH COUNTER === */}
        {view === 'tasbeeh' && (
          <div className="p-6 lg:p-12 animate-in fade-in max-w-4xl mx-auto w-full">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-2">Tasbeeh Counter</h2>
            <p className="text-xs font-bold opacity-40 uppercase tracking-widest mb-12">Digital Dhikr Companion</p>

            {/* Phrase Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { phrase: 'سُبْحَانَ اللَّهِ', trans: 'Glory be to Allah' },
                { phrase: 'الْحَمْدُ لِلَّهِ', trans: 'All praise is for Allah' },
                { phrase: 'اللَّهُ أَكْبَرُ', trans: 'Allah is the Greatest' },
                { phrase: 'لَا إِلَهَ إِلَّا اللَّهُ', trans: 'There is no god but Allah' },
                { phrase: 'أَسْتَغْفِرُ اللَّهَ', trans: 'I seek forgiveness from Allah' },
                { phrase: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', trans: 'Glory and praise be to Allah' }
              ].map(item => (
                <button
                  key={item.phrase}
                  onClick={() => { setTasbeehPhrase(item.phrase); setTasbeehPhraseTranslation(item.trans); setTasbeehCount(0); }}
                  className={`p-6 rounded-3xl border-2 transition-all text-left ${tasbeehPhrase === item.phrase ? 'border-[#D4AF37] bg-[#D4AF37]/5 shadow-lg' : 'border-emerald-100 dark:border-white/10 bg-white dark:bg-white/5 hover:border-emerald-300'}`}
                >
                  <p className="font-arabic text-2xl mb-2" dir="rtl">{item.phrase}</p>
                  <p className="text-[10px] font-bold opacity-50 uppercase tracking-wider">{item.trans}</p>
                </button>
              ))}
            </div>

            {/* Counter */}
            <div className="bg-gradient-to-br from-[#042F2C] to-emerald-900 p-12 rounded-[3rem] text-center text-white shadow-2xl mb-8">
              <p className="font-arabic text-4xl mb-8 text-[#D4AF37]" dir="rtl">{tasbeehPhrase}</p>
              <p className="text-sm opacity-50 mb-4 uppercase tracking-widest font-bold">{tasbeehPhraseTranslation}</p>

              <div className="relative w-64 h-64 mx-auto mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle
                    cx="100" cy="100" r="90" fill="none" stroke="#D4AF37" strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 90}`}
                    strokeDashoffset={`${2 * Math.PI * 90 * (1 - tasbeehCount / tasbeehTarget)}`}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-7xl font-black text-[#D4AF37]">{tasbeehCount}</p>
                  <p className="text-sm opacity-40 font-bold uppercase tracking-widest mt-2">/ {tasbeehTarget}</p>
                </div>
              </div>

              <button
                onClick={handleTasbeeh}
                className="w-32 h-32 rounded-full bg-[#D4AF37] text-[#042F2C] mx-auto flex items-center justify-center shadow-2xl hover:scale-105 active:scale-90 transition-all mb-6"
              >
                <span className="font-black text-2xl">TAP</span>
              </button>

              <div className="flex items-center justify-center gap-4">
                <button onClick={() => setTasbeehTarget(Math.max(10, tasbeehTarget - 10))} className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20">
                  <Minus size={20} />
                </button>
                <div className="px-6 py-3 bg-white/10 rounded-2xl">
                  <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Target</p>
                  <p className="text-2xl font-black text-[#D4AF37]">{tasbeehTarget}</p>
                </div>
                <button onClick={() => setTasbeehTarget(tasbeehTarget + 10)} className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20">
                  <Plus size={20} />
                </button>
                <button onClick={resetTasbeeh} className="w-12 h-12 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all ml-2">
                  <RefreshCw size={20} />
                </button>
              </div>
            </div>

            {/* Total Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-3xl text-center">
                <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-2">Total Tasbeehs</p>
                <p className="text-4xl font-black text-[#D4AF37]">{userStats.tasbeehCount}</p>
              </div>
              <div className="p-6 bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-3xl text-center">
                <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-2">Sessions Today</p>
                <p className="text-4xl font-black text-emerald-500">{Math.floor(userStats.tasbeehCount / 33)}</p>
              </div>
            </div>
          </div>
        )}

        {/* === PRAYER TIMES === */}
        {view === 'prayer' && (
          <div className="p-6 lg:p-12 animate-in fade-in max-w-4xl mx-auto w-full">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Prayer Times</h2>
                <p className="text-xs font-bold opacity-40 uppercase tracking-widest mt-2">Salah Schedule for Today</p>
              </div>
              <button onClick={fetchPrayerTimes} className="w-14 h-14 bg-[#D4AF37] text-[#042F2C] rounded-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg">
                <Compass size={24} />
              </button>
            </div>

            {!prayerTimes ? (
              <div className="text-center py-20 bg-white dark:bg-white/5 rounded-[3rem] border border-emerald-100 dark:border-white/10">
                <Bell className="mx-auto mb-6 text-[#D4AF37]" size={64} />
                <p className="text-2xl font-black mb-2">Get Your Prayer Times</p>
                <p className="text-sm opacity-50 mb-8">Enable location to see accurate times</p>
                <button onClick={fetchPrayerTimes} className="bg-[#D4AF37] text-[#042F2C] px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all">
                  Enable Location
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map((prayer, i) => {
                  const icons = [Moon, Sun, Sun, Sun, Moon];
                  const Icon = icons[i];
                  const now = new Date();
                  const [h, m] = prayerTimes[prayer].split(':').map(Number);
                  const prayerDate = new Date();
                  prayerDate.setHours(h, m, 0);
                  const isNext = prayerDate > now && (i === 0 || prayerTimes[['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'][i - 1]]);
                  const nextPrayer = prayerDate > now && !['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].slice(0, i).some(p => {
                    const [ph, pm] = prayerTimes[p].split(':').map(Number);
                    const pd = new Date();
                    pd.setHours(ph, pm, 0);
                    return pd > now;
                  });

                  return (
                    <div key={prayer} className={`p-8 rounded-[2.5rem] flex items-center justify-between transition-all ${nextPrayer ? 'bg-gradient-to-r from-[#042F2C] to-emerald-800 text-white shadow-2xl' : 'bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10'}`}>
                      <div className="flex items-center gap-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${nextPrayer ? 'bg-[#D4AF37] text-[#042F2C]' : 'bg-emerald-50 dark:bg-white/10 text-emerald-600 dark:text-emerald-400'}`}>
                          <Icon size={28} />
                        </div>
                        <div>
                          <p className="font-black text-2xl mb-1">{prayer}</p>
                          <p className={`text-xs font-bold uppercase tracking-widest ${nextPrayer ? 'opacity-60' : 'opacity-40'}`}>
                            {nextPrayer ? 'Next Prayer' : 'Prayer Time'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-4xl font-black ${nextPrayer ? 'text-[#D4AF37]' : ''}`}>{prayerTimes[prayer]}</p>
                      </div>
                    </div>
                  );
                })}

                {/* Qibla Direction */}
                {qiblaDirection && (
                  <div className="mt-8 p-8 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-[2.5rem] border border-[#D4AF37]/20">
                    <div className="flex items-center gap-4 mb-4">
                      <Compass className="text-[#D4AF37]" size={28} />
                      <h3 className="font-black text-xl">Qibla Direction</h3>
                    </div>
                    <p className="text-5xl font-black text-[#D4AF37] mb-2">{qiblaDirection.toFixed(1)}°</p>
                    <p className="text-sm opacity-50">from North</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* === DUAS === */}
        {view === 'duas' && (
          <div className="p-6 lg:p-12 animate-in fade-in max-w-4xl mx-auto w-full">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-2">Daily Duas</h2>
            <p className="text-xs font-bold opacity-40 uppercase tracking-widest mb-8">Essential Supplications</p>

            {/* Category Filter */}
            <div className="flex gap-3 overflow-x-auto pb-4 mb-8 hide-scrollbar">
              {['All', ...new Set(DUAS.map(d => d.category))].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedDuaCategory(cat)}
                  className={`px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all ${selectedDuaCategory === cat ? 'bg-[#042F2C] text-[#D4AF37]' : 'bg-white dark:bg-white/5 border border-emerald-100 dark:border-white/10'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredDuas.map(dua => (
                <div key={dua.id} className="p-8 bg-white dark:bg-white/5 rounded-[2.5rem] border border-emerald-100 dark:border-white/10 hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40 bg-emerald-50 dark:bg-white/10 px-3 py-1 rounded-full">{dua.category}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(dua.arabic);
                        showToast('Copied!');
                      }}
                      className="opacity-30 hover:opacity-100 transition-opacity"
                    >
                      <Copy size={18} />
                    </button>
                  </div>
                  <p className="font-arabic text-3xl leading-loose mb-6 text-right" dir="rtl">{dua.arabic}</p>
                  <p className="text-sm italic opacity-70 leading-relaxed">{dua.translation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === 99 NAMES === */}
        {view === 'names' && (
          <div className="p-6 lg:p-12 animate-in fade-in max-w-5xl mx-auto w-full">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-2">99 Names of Allah</h2>
            <p className="text-xs font-bold opacity-40 uppercase tracking-widest mb-12">Al-Asma ul-Husna</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NAMES_OF_ALLAH.map(name => (
                <div key={name.num} className="group p-6 bg-white dark:bg-white/5 rounded-[2rem] border border-emerald-100 dark:border-white/10 hover:border-[#D4AF37] hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center font-black text-xs">{name.num}</span>
                        <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">{name.translit}</p>
                      </div>
                      <p className="font-black text-lg mb-1">{name.meaning}</p>
                    </div>
                    <p className="font-arabic text-4xl text-[#D4AF37] group-hover:scale-110 transition-transform" dir="rtl">{name.arabic}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === SETTINGS === */}
        {view === 'settings' && (
          <div className="p-6 lg:p-12 animate-in fade-in max-w-4xl mx-auto w-full">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Account Settings</h2>
              <button onClick={() => setView('home')} className="lg:hidden w-12 h-12 bg-emerald-50 dark:bg-white/5 rounded-2xl flex items-center justify-center"><ChevronLeft size={24} /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Profile Card */}
              <div className="bg-[#042F2C] p-10 rounded-[3rem] text-white flex flex-col items-center gap-8 shadow-2xl border border-white/5">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-[2.5rem] bg-[#D4AF37] p-1.5 overflow-hidden shadow-2xl">
                    <img src={getAvatarSrc()} alt="avatar" className="w-full h-full object-cover bg-[#042F2C] rounded-[2.2rem]" />
                  </div>
                  <div className="absolute -right-2 -bottom-2 flex flex-col gap-2">
                    <button onClick={handleAvatarChange} className="p-3 bg-white text-[#042F2C] rounded-2xl shadow-xl hover:scale-110 transition-transform"><Edit3 size={18} /></button>
                    <button onClick={() => fileInputRef.current.click()} className="p-3 bg-[#D4AF37] text-[#042F2C] rounded-2xl shadow-xl hover:scale-110 transition-transform"><Camera size={18} /></button>
                  </div>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                </div>
                <div className="w-full space-y-4 text-center">
                  <input type="text" value={profile.displayName} placeholder="Your Display Name" onChange={e => setProfile({ ...profile, displayName: e.target.value })} className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-center font-black text-xl w-full outline-none focus:border-[#D4AF37] transition-all" />
                  <textarea value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} placeholder="A short bio about yourself..." className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-center text-sm font-medium w-full outline-none focus:border-[#D4AF37] h-32 resize-none transition-all" />
                </div>
                <button onClick={saveProfileData} className={`w-full py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 transition-all ${saveStatus === 'saved' ? 'bg-emerald-500 text-white' : 'bg-[#D4AF37] text-[#042F2C] shadow-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]'}`}>
                  {saveStatus === 'saving' ? <Loader2 size={24} className="animate-spin" /> : <Save size={24} />}
                  {saveStatus === 'saved' ? 'Profile Saved' : 'Update Profile'}
                </button>
              </div>

              {/* Preferences */}
              <div className="space-y-6">
                {/* Language Settings */}
                <div className="bg-white dark:bg-white/5 p-8 rounded-[3rem] border border-emerald-100 dark:border-white/10">
                  <h4 className="font-black text-lg tracking-tight mb-6 flex items-center gap-2"><Languages size={20} className="text-[#D4AF37]" /> Translation</h4>
                  <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-3">Primary</p>
                  <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full bg-emerald-50 dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-2xl py-3 px-4 font-bold mb-4 outline-none focus:border-[#D4AF37]">
                    {TRANSLATIONS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                  <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-3">Secondary (Comparison)</p>
                  <select value={secondaryTranslation} onChange={e => setSecondaryTranslation(e.target.value)} className="w-full bg-emerald-50 dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-2xl py-3 px-4 font-bold outline-none focus:border-[#D4AF37]">
                    {TRANSLATIONS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>

                {/* Daily Goal */}
                <div className="bg-white dark:bg-white/5 p-8 rounded-[3rem] border border-emerald-100 dark:border-white/10">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="font-black text-lg tracking-tight">Daily Goal</h4>
                    <span className="text-3xl font-black text-[#D4AF37]">{userStats.dailyGoal}</span>
                  </div>
                  <p className="text-xs font-bold opacity-30 uppercase tracking-[0.2em] mb-4 text-center">Ayahs to read per day</p>
                  <input type="range" min="1" max="100" value={userStats.dailyGoal} onChange={e => setUserStats({ ...userStats, dailyGoal: parseInt(e.target.value) })} className="w-full accent-[#D4AF37] h-2 rounded-full appearance-none bg-emerald-100 dark:bg-white/10" />
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="flex-1 bg-white dark:bg-white/5 p-6 rounded-[2rem] flex flex-col items-center gap-3 border border-emerald-100 dark:border-white/10 font-bold hover:shadow-md transition-all">
                    {theme === 'dark' ? <Sun className="text-[#D4AF37]" /> : <Moon className="text-[#D4AF37]" />}
                    <span className="text-xs uppercase tracking-widest">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>
                  <button onClick={exportData} className="flex-1 bg-white dark:bg-white/5 p-6 rounded-[2rem] flex flex-col items-center gap-3 border border-emerald-100 dark:border-white/10 font-bold hover:shadow-md transition-all">
                    <Download className="text-emerald-500" />
                    <span className="text-xs uppercase tracking-widest">Export Backup</span>
                  </button>
                </div>

                <button onClick={wipeAllData} className="w-full bg-red-50 dark:bg-red-500/5 p-6 rounded-[2.5rem] flex items-center justify-center gap-3 font-black text-xs text-red-500 border border-red-100 dark:border-red-500/10 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={20} /> Delete All Local Progress</button>
                <button onClick={handleSignOut} className="w-full bg-[#042F2C] p-6 rounded-[2.5rem] flex items-center justify-center gap-3 font-black text-sm text-[#D4AF37] shadow-xl hover:scale-[1.02] transition-all"><LogOut size={20} /> Logout from Session</button>
              </div>
            </div>
          </div>
        )}

        {/* === READING VIEW === */}
        {view === 'reading' && (
          <div className="fixed inset-0 z-[200] bg-white dark:bg-[#021514] flex flex-col lg:flex-row animate-in slide-in-from-bottom overflow-hidden">
            <div className="flex-1 flex flex-col relative h-full">
              <header className="p-6 lg:p-8 flex justify-between items-center bg-white/50 dark:bg-[#021514]/50 backdrop-blur-xl border-b border-emerald-100 dark:border-white/5">
                <button onClick={() => setView('home')} className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-white/5 flex items-center justify-center hover:bg-emerald-100 dark:hover:bg-white/10 transition-colors"><ChevronLeft size={28} /></button>
                <div className="text-center">
                  <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.3em] mb-1">{readingSurah?.englishName}</p>
                  <h4 className="text-2xl font-black tracking-tight">Ayah {currentIndex + 1}</h4>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setShowJournal(true)} className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-white/5 flex items-center justify-center hover:scale-105 transition-transform">
                    <Feather size={20} />
                  </button>
                  <button onClick={toggleBookmark} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${userStats.bookmarks?.find(b => b.number === ayahs[currentIndex]?.number) ? 'bg-[#D4AF37] text-[#042F2C] shadow-lg' : 'bg-emerald-50 dark:bg-white/5'}`}>
                    {userStats.bookmarks?.find(b => b.number === ayahs[currentIndex]?.number) ? <BookmarkCheck size={22} /> : <Bookmark size={22} />}
                  </button>
                </div>
              </header>

              {/* Reading Mode Tabs */}
              <div className="px-6 lg:px-24 pt-6">
                <div className="flex gap-2 bg-emerald-50 dark:bg-white/5 p-1.5 rounded-2xl w-fit mx-auto">
                  {[
                    { id: 'normal', label: 'Read', icon: BookOpen },
                    { id: 'memorize', label: 'Memorize', icon: Brain },
                    { id: 'wordbyword', label: 'Word by Word', icon: List }
                  ].map(mode => (
                    <button
                      key={mode.id}
                      onClick={() => setReadingMode(mode.id)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${readingMode === mode.id ? 'bg-[#042F2C] text-[#D4AF37] shadow' : 'opacity-50 hover:opacity-100'}`}
                    >
                      <mode.icon size={14} />
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 lg:px-24 py-12 flex flex-col items-center justify-center text-center">
                <div className="max-w-4xl w-full">
                  {/* Normal Mode */}
                  {readingMode === 'normal' && (
                    <>
                      <p
                        className="text-5xl lg:text-7xl leading-[2.2] lg:leading-[2.5] font-arabic mb-12 select-text selection:bg-[#D4AF37]/30"
                        style={{ fontSize: `${fontSize}%` }}
                        dir="rtl"
                      >
                        {ayahs[currentIndex]?.text}
                      </p>
                      <p className="text-xl lg:text-2xl font-medium opacity-80 leading-relaxed max-w-2xl mx-auto mb-4">{ayahs[currentIndex]?.translation}</p>
                      {secondaryTranslation !== language && (
                        <p className="text-lg opacity-50 leading-relaxed max-w-2xl mx-auto italic">{ayahs[currentIndex]?.translation2}</p>
                      )}
                    </>
                  )}

                  {/* Memorize Mode */}
                  {readingMode === 'memorize' && (
                    <div>
                      <p className="text-sm font-black opacity-40 uppercase tracking-widest mb-8">Tap words to reveal them</p>
                      <div className="text-4xl lg:text-6xl leading-loose font-arabic" dir="rtl">
                        {ayahs[currentIndex]?.text.split(' ').map((word, i) => (
                          <span
                            key={i}
                            onClick={() => {
                              const newSet = new Set(memorizedWords);
                              newSet.has(i) ? newSet.delete(i) : newSet.add(i);
                              setMemorizedWords(newSet);
                            }}
                            className={`inline-block mx-1 cursor-pointer transition-all ${memorizedWords.has(i) ? 'text-inherit' : 'bg-emerald-200/50 dark:bg-white/20 rounded px-2 blur-sm hover:blur-none'}`}
                          >
                            {memorizedWords.has(i) ? word : '●●●'}
                          </span>
                        ))}
                      </div>
                      <div className="mt-12 flex justify-center gap-4">
                        <button
                          onClick={() => setMemorizedWords(new Set(ayahs[currentIndex]?.text.split(' ').map((_, i) => i)))}
                          className="px-6 py-3 bg-[#D4AF37] text-[#042F2C] rounded-2xl font-black text-sm flex items-center gap-2"
                        >
                          <Eye size={16} /> Reveal All
                        </button>
                        <button
                          onClick={() => setMemorizedWords(new Set())}
                          className="px-6 py-3 bg-emerald-50 dark:bg-white/10 rounded-2xl font-black text-sm flex items-center gap-2"
                        >
                          <EyeOff size={16} /> Hide All
                        </button>
                      </div>
                      {memorizedWords.size === ayahs[currentIndex]?.text.split(' ').length && (
                        <p className="mt-8 text-[#D4AF37] font-black text-xl animate-pulse">✨ MashaAllah! All words revealed</p>
                      )}
                    </div>
                  )}

                  {/* Word by Word Mode */}
                  {readingMode === 'wordbyword' && (
                    <div>
                      <p className="text-sm font-black opacity-40 uppercase tracking-widest mb-8">Word by Word Translation</p>
                      <div className="text-3xl lg:text-5xl leading-loose font-arabic" dir="rtl">
                        {ayahs[currentIndex]?.text.split(' ').map((word, i) => (
                          <span key={i} className="inline-block mx-2 my-3 text-center">
                            <p className="text-4xl lg:text-6xl mb-2">{word}</p>
                            <p className="text-xs opacity-50">word {i + 1}</p>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Font Size Controls */}
              <div className="px-6 lg:px-24 pb-2 flex items-center justify-center gap-4">
                <button onClick={() => setFontSize(Math.max(60, fontSize - 10))} className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-white/10 flex items-center justify-center hover:scale-110 transition-transform">
                  <Minus size={16} />
                </button>
                <span className="text-xs font-black opacity-40 uppercase tracking-widest">Font {fontSize}%</span>
                <button onClick={() => setFontSize(Math.min(160, fontSize + 10))} className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-white/10 flex items-center justify-center hover:scale-110 transition-transform">
                  <Plus size={16} />
                </button>
              </div>

              {/* Player Controls */}
              <div className="p-6 lg:p-10 lg:max-w-4xl lg:mx-auto w-full">
                <div className="bg-emerald-50/80 dark:bg-[#042F2C]/80 backdrop-blur-3xl rounded-[3rem] p-6 lg:p-8 border border-emerald-100 dark:border-white/10 shadow-2xl">
                  <div className="flex items-center justify-between mb-6 px-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black opacity-30 uppercase tracking-widest mb-1">Reciting by</span>
                      <span className="font-bold text-sm">{selectedReciter.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => fetchTafsir()} className="opacity-40 hover:opacity-100 hover:text-[#D4AF37] transition-all" title="Tafsir">
                        <BookOpen size={20} />
                      </button>
                      <button onClick={shareVerse} className="opacity-40 hover:opacity-100 hover:text-[#D4AF37] transition-all" title="Share">
                        <Share2 size={20} />
                      </button>
                      <button onClick={() => setIsMuted(!isMuted)} className={`transition-colors ${isMuted ? 'text-red-500' : 'opacity-40 hover:opacity-100'}`}>
                        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                      </button>
                      <button onClick={() => setIsRepeat(!isRepeat)} className={`transition-colors ${isRepeat ? 'text-[#D4AF37] drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]' : 'opacity-20 hover:opacity-100'}`}><Repeat size={20} /></button>
                      <button onClick={() => setPlaybackSpeed(s => s >= 2 ? 0.5 : s + 0.25)} className="text-[10px] font-black bg-white dark:bg-white/10 px-3 py-1.5 rounded-xl hover:scale-105 transition-transform">{playbackSpeed}x</button>
                      <button onClick={() => setShowReciterPicker(true)} className="opacity-40 hover:opacity-100 hover:text-[#D4AF37] transition-all"><Sliders size={20} /></button>
                    </div>
                  </div>

                  <div className="mb-6 relative">
                    <div className="h-2 w-full bg-emerald-200/30 dark:bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#D4AF37] transition-all duration-300 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-around">
                    <button onClick={handlePrev} className="p-4 opacity-50 hover:opacity-100 transition-opacity"><SkipBack size={36} fill="currentColor" /></button>
                    <button onClick={() => { triggerHaptic(); setIsPlaying(!isPlaying); }} className="w-24 h-24 rounded-[3rem] bg-[#042F2C] flex items-center justify-center text-[#D4AF37] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                      {isPlaying ? <Pause size={44} fill="currentColor" /> : <Play size={44} fill="currentColor" className="ml-2" />}
                    </button>
                    <button onClick={handleNext} className="p-4 opacity-50 hover:opacity-100 transition-opacity"><SkipForward size={36} fill="currentColor" /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Nav */}
      {view !== 'reading' && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-[#021514]/90 backdrop-blur-3xl px-6 py-4 pb-8 flex justify-between items-center rounded-t-[3rem] border-t border-emerald-100 dark:border-white/10 z-[150] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          {[
            { id: 'home', icon: Home },
            { id: 'explore', icon: Search },
            { id: 'tasbeeh', icon: Hash },
            { id: 'duas', icon: Heart },
            { id: 'settings', icon: User }
          ].map(tab => (
            <button key={tab.id} onClick={() => { triggerHaptic(); setView(tab.id); }} className={`flex flex-col items-center gap-1.5 relative transition-all ${view === tab.id ? 'text-[#D4AF37] scale-110' : 'text-emerald-200 dark:text-white/20'}`}>
              <tab.icon size={24} fill={view === tab.id ? 'currentColor' : 'none'} strokeWidth={view === tab.id ? 2.5 : 2} />
              {view === tab.id && <div className="absolute -bottom-1.5 w-1.5 h-1.5 bg-[#D4AF37] rounded-full shadow-[0_0_8px_#D4AF37]" />}
            </button>
          ))}
        </nav>
      )}

      {/* Reciter Picker Modal */}
      {showReciterPicker && (
        <div className="fixed inset-0 bg-[#042F2C]/70 backdrop-blur-xl z-[400] flex items-center justify-center p-6 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-[#021514] rounded-[3.5rem] p-10 shadow-2xl border border-white/10 max-h-[85vh] flex flex-col relative">
            <button onClick={() => setShowReciterPicker(false)} className="absolute top-8 right-8 w-12 h-12 rounded-full bg-emerald-50 dark:bg-white/5 flex items-center justify-center hover:scale-110 transition-transform"><X size={24} /></button>

            <div className="mb-10">
              <h3 className="text-3xl font-black tracking-tight mb-2">Select Reciter</h3>
              <p className="text-xs font-bold opacity-30 uppercase tracking-widest">Choose a voice that moves your soul</p>
            </div>

            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
              {RECITERS.map(r => (
                <button key={r.id} onClick={() => { setSelectedReciter(r); localStorage.setItem('quran_reciter', JSON.stringify(r)); setShowReciterPicker(false); }} className={`w-full p-6 rounded-[2rem] border-2 flex items-center justify-between transition-all group ${selectedReciter.id === r.id ? 'border-[#D4AF37] bg-[#D4AF37]/5 shadow-xl' : 'border-transparent bg-emerald-50 dark:bg-white/5 hover:border-emerald-100 dark:hover:border-white/10'}`}>
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${selectedReciter.id === r.id ? 'bg-[#D4AF37] text-[#042F2C]' : 'bg-white dark:bg-white/10 group-hover:bg-[#042F2C] group-hover:text-[#D4AF37]'}`}><Headphones size={28} /></div>
                    <div className="text-left">
                      <p className="font-black text-lg mb-0.5">{r.name}</p>
                      <p className="text-[10px] font-bold opacity-40 uppercase tracking-[0.2em]">{r.sub}</p>
                    </div>
                  </div>
                  {selectedReciter.id === r.id && <CheckCircle2 className="text-[#D4AF37]" size={28} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tafsir Modal */}
      {showTafsir && (
        <div className="fixed inset-0 bg-[#042F2C]/70 backdrop-blur-xl z-[400] flex items-center justify-center p-6 animate-in fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-[#021514] rounded-[3rem] p-10 shadow-2xl border border-white/10 max-h-[85vh] flex flex-col relative">
            <button onClick={() => setShowTafsir(false)} className="absolute top-8 right-8 w-12 h-12 rounded-full bg-emerald-50 dark:bg-white/5 flex items-center justify-center hover:scale-110 transition-transform"><X size={24} /></button>

            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="text-[#D4AF37]" size={28} />
              <h3 className="text-2xl font-black tracking-tight">Tafsir</h3>
            </div>
            <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-6">{readingSurah?.englishName} • Ayah {currentIndex + 1}</p>
            <div className="overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-lg leading-relaxed">{tafsirText}</p>
            </div>
          </div>
        </div>
      )}

      {/* Journal Modal */}
      {showJournal && (
        <div className="fixed inset-0 bg-[#042F2C]/70 backdrop-blur-xl z-[400] flex items-center justify-center p-6 animate-in fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-[#021514] rounded-[3rem] p-10 shadow-2xl border border-white/10 max-h-[85vh] flex flex-col relative">
            <button onClick={() => setShowJournal(false)} className="absolute top-8 right-8 w-12 h-12 rounded-full bg-emerald-50 dark:bg-white/5 flex items-center justify-center hover:scale-110 transition-transform"><X size={24} /></button>

            <div className="flex items-center gap-3 mb-6">
              <Feather className="text-[#D4AF37]" size={28} />
              <h3 className="text-2xl font-black tracking-tight">Reflect on this Verse</h3>
            </div>
            <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-6">{readingSurah?.englishName} • Ayah {currentIndex + 1}</p>

            <textarea
              value={journalEntry}
              onChange={e => setJournalEntry(e.target.value)}
              placeholder="Write your thoughts, reflections, or what this verse means to you..."
              className="bg-emerald-50 dark:bg-white/5 border border-emerald-100 dark:border-white/10 rounded-2xl p-5 text-base font-medium w-full outline-none focus:border-[#D4AF37] h-48 resize-none transition-all mb-4"
            />

            <div className="flex gap-3">
              <button onClick={() => setShowJournal(false)} className="flex-1 bg-emerald-50 dark:bg-white/5 p-4 rounded-2xl font-black text-sm">Cancel</button>
              <button onClick={saveReflection} className="flex-1 bg-[#D4AF37] text-[#042F2C] p-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                <Save size={18} /> Save Reflection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[500] animate-in slide-in-from-top">
          <div className={`px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border flex items-center gap-3 ${toast.type === 'error' ? 'bg-red-500/90 border-red-400 text-white' : 'bg-[#042F2C]/90 border-[#D4AF37]/50 text-white'}`}>
            {toast.type === 'error' ? <AlertCircle size={18} /> : <Sparkles size={18} className="text-[#D4AF37]" />}
            <p className="font-black text-sm">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && <div className="fixed inset-0 bg-[#042F2C]/40 backdrop-blur-md flex items-center justify-center z-[1000]"><div className="bg-white/10 p-10 rounded-[3rem] backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center gap-4"><Loader2 className="text-[#D4AF37] animate-spin" size={48} /><p className="text-white font-black text-xs uppercase tracking-widest">Fetching Content...</p></div></div>}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          margin: 0;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          background: #F8FBFD;
          overflow-x: hidden;
        }

        .dark body { background: #021514; }

        .font-arabic { font-family: 'Amiri', serif; }

        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.2); border-radius: 10px; }

        .animate-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .fade-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .slide-in-from-right { animation: slideRight 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .slide-in-from-bottom { animation: slideBottom 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .slide-in-from-top { animation: slideTop 0.4s cubic-bezier(0.16, 1, 0.3, 1); }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideBottom { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideTop { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }

        input[type=range]::-webkit-slider-thumb { appearance: none; width: 24px; height: 24px; background: #D4AF37; border-radius: 50%; cursor: pointer; border: 5px solid white; box-shadow: 0 5px 15px rgba(0,0,0,0.2); transition: transform 0.2s; }
        input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.1); }

        select { background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 1em; padding-right: 2.5rem; appearance: none; }

        @media (min-width: 1024px) {
          body { overflow-y: auto; }
        }
      `}</style>
    </div>
  );
}
