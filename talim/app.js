const { useState, useEffect, useRef, createContext, useContext } = React;

const LanguageContext = createContext();

const translations = {
  uz: {
    news: "Yangiliklar",
    advertisements: "Reklamalar",
    premiumFeatures: "Premium Xususiyatlar",
    chat: "Chat",
    registration: "Roʻyxatdan oʻtish",
    tests: "Testlar",
    studentPanel: "O‘quvchi Paneli",
    teacherPanel: "O‘qituvchi Paneli",
    parentPanel: "Ota-ona Paneli",
    adminPanel: "Admin Paneli",
    menuProfile: "Profil",
    menuSettings: "Sozlamalar",
    menuLanguage: "Til",
    purchasePremium: "Premium sotib olish (50,000 so‘m)",
    premiumPurchased: "Premium obuna muvaffaqiyatli sotib olindi!",
    send: "Yuborish",
    recordVoice: "Ovozli xabar",
    stopRecording: "Yozishni to‘xtatish",
    sendMedia: "Media yuborish",
    delete: "O‘chirish",
    name: "Ism",
    role: "Rolni tanlang",
    class: "Sinf",
    emailOrPhone: "Email yoki Telefon raqami",
    password: "Parol",
    register: "Roʻyxatdan oʻtish",
    addChild: "Farzand qo‘shish",
    childNavigation: "Farzand navigatsiyasi",
    newChat: "Yangi chat ochish",
    contactAdmin: "Admin bilan bog‘lanish",
    addQuestion: "Savol qo‘shish",
    updateQuestion: "Savolni yangilash",
    viewReport: "Hisobotni ko‘rish",
    awardMonthly: "Oylik reyting sovg‘alarini tarqatish",
    giftPremium: "Premium sovg‘a qilish",
    correctAnswer: "To‘g‘ri javob! +1 ball",
    incorrectAnswer: "Noto‘g‘ri javob.",
    testCompleted: "Test yakunlandi! Umumiy ball: ",
    onlyPremiumMedia: "Faqat premium foydalanuvchilar yoki adminlar media yuborishi mumkin."
  },
  en: {
    news: "News",
    advertisements: "Advertisements",
    premiumFeatures: "Premium Features",
    chat: "Chat",
    registration: "Registration",
    tests: "Tests",
    studentPanel: "Student Panel",
    teacherPanel: "Teacher Panel",
    parentPanel: "Parent Panel",
    adminPanel: "Admin Panel",
    menuProfile: "Profile",
    menuSettings: "Settings",
    menuLanguage: "Language",
    purchasePremium: "Purchase Premium (50,000 UZS)",
    premiumPurchased: "Premium subscription successfully purchased!",
    send: "Send",
    recordVoice: "Record Voice",
    stopRecording: "Stop Recording",
    sendMedia: "Send Media",
    delete: "Delete",
    name: "Name",
    role: "Select Role",
    class: "Class",
    emailOrPhone: "Email or Phone Number",
    password: "Password",
    register: "Register",
    addChild: "Add Child",
    childNavigation: "Child Navigation",
    newChat: "Open New Chat",
    contactAdmin: "Contact Admin",
    addQuestion: "Add Question",
    updateQuestion: "Update Question",
    viewReport: "View Report",
    awardMonthly: "Distribute Monthly Rating Awards",
    giftPremium: "Gift Premium",
    correctAnswer: "Correct Answer! +1 point",
    incorrectAnswer: "Incorrect Answer.",
    testCompleted: "Test Completed! Total Score: ",
    onlyPremiumMedia: "Only premium users or admins can send media."
  },
  ru: {
    news: "Новости",
    advertisements: "Реклама",
    premiumFeatures: "Премиум функции",
    chat: "Чат",
    registration: "Регистрация",
    tests: "Тесты",
    studentPanel: "Панель ученика",
    teacherPanel: "Панель учителя",
    parentPanel: "Панель родителя",
    adminPanel: "Панель администратора",
    menuProfile: "Профиль",
    menuSettings: "Настройки",
    menuLanguage: "Язык",
    purchasePremium: "Купить премиум (50,000 сум)",
    premiumPurchased: "Премиум подписка успешно приобретена!",
    send: "Отправить",
    recordVoice: "Записать голос",
    stopRecording: "Остановить запись",
    sendMedia: "Отправить медиа",
    delete: "Удалить",
    name: "Имя",
    role: "Выберите роль",
    class: "Класс",
    emailOrPhone: "Электронная почта или номер телефона",
    password: "Пароль",
    register: "Зарегистрироваться",
    addChild: "Добавить ребенка",
    childNavigation: "Навигация ребенка",
    newChat: "Открыть новый чат",
    contactAdmin: "Связаться с администратором",
    addQuestion: "Добавить вопрос",
    updateQuestion: "Обновить вопрос",
    viewReport: "Посмотреть отчет",
    awardMonthly: "Распределить ежемесячные награды",
    giftPremium: "Подарить премиум",
    correctAnswer: "Правильный ответ! +1 балл",
    incorrectAnswer: "Неправильный ответ.",
    testCompleted: "Тест завершен! Общий балл: ",
    onlyPremiumMedia: "Только премиум пользователи или администраторы могут отправлять медиа."
  }
};

const initialQuestions = Array.from({ length: 11 }, (_, gradeIndex) => {
  const grade = gradeIndex + 1;
  return Array.from({ length: 15 }, (_, qIndex) => ({
    id: grade * 100 + qIndex + 1,
    grade: grade,
    subject: ["Matematika", "Fizika", "Ingliz tili"][qIndex % 3],
    question: `${grade}-sinf, ${["Matematika", "Fizika", "Ingliz tili"][qIndex % 3]} savoli ${qIndex + 1}`,
    options: ["Variant A", "Variant B", "Variant C"],
    correct: Math.floor(Math.random() * 3)
  }));
}).flat();

const initialNews = [
  { id: 1, title: "Yangi matematika kursi ochildi!", content: "Endi 8-11 sinflar uchun maxsus kurs mavjud.", date: "2025-07-30", type: "news" },
  { id: 2, title: "Reklama: Premium obuna", content: "Reklamasiz tajriba uchun premium oling! Narxi: 50,000 so‘m", date: "2025-07-31", type: "ad" }
];

const NewsSection = ({ isPremium }) => {
  const { t } = useContext(LanguageContext);
  const newsItems = initialNews.filter(item => item.type === "news");
  const ads = initialNews.filter(item => item.type === "ad");

  return (
    <div className="p-6 bg-white rounded-lg shadow-md m-4 panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-newspaper mr-2"></i> {t.news}
      </h2>
      {newsItems.map(item => (
        <div key={item.id} className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
          <p className="text-gray-600">{item.content}</p>
          <p className="text-sm text-gray-500">{item.date}</p>
        </div>
      ))}
      {!isPremium && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800">{t.advertisements}</h3>
          {ads.map(item => (
            <div key={item.id} className="mb-4 ad-block">
              <h4 className="text-md font-semibold text-gray-800">{item.title}</h4>
              <p className="text-gray-600">{item.content}</p>
              <p className="text-sm text-gray-500">{item.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const PremiumFeatures = ({ onPurchasePremium }) => {
  const { t } = useContext(LanguageContext);
  return (
    <div className="p-6 bg-white rounded-lg shadow-md m-4 panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-star mr-2"></i> {t.premiumFeatures}
      </h2>
      <p className="mb-4">{t.purchasePremium}</p>
      <button onClick={onPurchasePremium} className="btn bg-yellow-500">{t.purchasePremium}</button>
    </div>
  );
};

const RegistrationPanel = ({ onRegister }) => {
  const { t } = useContext(LanguageContext);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [classGrade, setClassGrade] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (name && role && (role !== 'student' || classGrade) && emailOrPhone && password) {
      onRegister({ name, role, classGrade: role === 'student' ? classGrade : '', emailOrPhone, password });
    } else {
      alert("Iltimos, barcha maydonlarni to‘ldiring.");
    }
  };

  return (
    <div className="panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-user-plus mr-2"></i> {t.registration}
      </h2>
      <div className="grid grid-cols-1 gap-4">
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.name} />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">{t.role}</option>
          <option value="student">O‘quvchi</option>
          <option value="teacher">O‘qituvchi</option>
          <option value="parent">Ota-ona</option>
          <option value="admin">Admin</option>
        </select>
        {role === 'student' && (
          <select value={classGrade} onChange={(e) => setClassGrade(e.target.value)}>
            <option value="">{t.class}</option>
            {Array.from({ length: 11 }, (_, i) => i + 1).map(grade => (
              <option key={grade} value={grade}>{grade}-sinf</option>
            ))}
          </select>
        )}
        <input type="text" value={emailOrPhone} onChange={(e) => setEmailOrPhone(e.target.value)} placeholder={t.emailOrPhone} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.password} />
        <button onClick={handleSubmit} className="btn bg-blue-500">{t.register}</button>
      </div>
    </div>
  );
};

const TestSection = ({ onComplete, questions, grade, userId }) => {
  const { t } = useContext(LanguageContext);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const filteredQuestions = questions.filter(q => q.grade === parseInt(grade));

  const handleAnswer = (index) => {
    const correctSound = document.getElementById('correct-sound');
    const incorrectSound = document.getElementById('incorrect-sound');
    const button = document.getElementById(`option-${index}`);
    if (index === filteredQuestions[currentQuestion].correct) {
      setScore(score + 1);
      button.classList.add('correct-answer');
      if (correctSound) correctSound.play();
      alert(t.correctAnswer);
    } else {
      button.classList.add('incorrect-answer');
      if (incorrectSound) incorrectSound.play();
      alert(t.incorrectAnswer);
    }
    setTimeout(() => {
      button.classList.remove('correct-answer', 'incorrect-answer');
      if (currentQuestion + 1 < filteredQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        onComplete(userId, score);
        alert(`${t.testCompleted}${score}`);
      }
    }, 500);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md m-4 panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-question-circle mr-2"></i> {grade}-sinf {t.tests}
      </h2>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{filteredQuestions[currentQuestion].question}</h3>
        <p className="text-sm text-gray-500">Savol {currentQuestion + 1}/{filteredQuestions.length}</p>
        <div className="mt-4">
          {filteredQuestions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              id={`option-${index}`}
              onClick={() => handleAnswer(index)}
              className="block w-full p-3 mb-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-left"
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const ParentPanel = ({ students, users, onAddChild, onNewChat }) => {
  const { t } = useContext(LanguageContext);
  const [childId, setChildId] = useState('');
  const userData = useContext(LanguageContext);

  const handleAddChildSubmit = () => {
    if (childId) {
      onAddChild(childId);
      setChildId('');
    } else {
      alert(t.selectUser);
    }
  };

  return (
    <div className="panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-user-friends mr-2"></i> {t.parentPanel}
      </h2>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{t.addChild}</h3>
        <select value={childId} onChange={(e) => setChildId(e.target.value)}>
          <option value="">{t.selectUser}</option>
          {students.map(student => (
            <option key={student.id} value={student.id}>{student.name} ({student.class})</option>
          ))}
        </select>
        <button onClick={handleAddChildSubmit} className="btn bg-blue-500 mt-2">{t.addChild}</button>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{t.childNavigation}</h3>
        <p>Navigatsiya keyinroq ishlab chiqiladi.</p>
      </div>
      {(userData.premium || userData.role === 'admin') && (
        <button onClick={onNewChat} className="btn bg-purple-500">{t.newChat}</button>
      )}
    </div>
  );
};

const AdminPanel = ({ students, users, news, setNews, questions, setQuestions, onGiftPremium }) => {
  const { t } = useContext(LanguageContext);
  const [newNews, setNewNews] = useState({ title: '', content: '', type: 'news' });
  const [newQuestion, setNewQuestion] = useState({ grade: 1, subject: '', question: '', options: ['', '', ''], correct: 0 });
  const [selectedUser, setSelectedUser] = useState('');

  const handleAddNews = () => {
    if (newNews.title && newNews.content) {
      setNews([...news, { id: news.length + 1, ...newNews, date: new Date().toISOString().slice(0, 10) }]);
      setNewNews({ title: '', content: '', type: 'news' });
      alert(t.newsAdded);
    }
  };

  const handleAddQuestion = () => {
    if (newQuestion.question && newQuestion.options.every(opt => opt)) {
      setQuestions([...questions, { id: questions.length + 1, ...newQuestion }]);
      setNewQuestion({ grade: 1, subject: '', question: '', options: ['', '', ''], correct: 0 });
      alert(t.questionAdded);
    }
  };

  const handleDistributeAwards = () => {
    const topStudent = students.sort((a, b) => b.points - a.points)[0];
    if (topStudent) {
      setNews([...news, {
        id: news.length + 1,
        title: `Oylik reyting g‘olibi: ${topStudent.name}`,
        content: `${topStudent.name} ${topStudent.points} ball bilan g‘olib bo‘ldi!`,
        date: new Date().toISOString().slice(0, 10),
        type: 'news'
      }]);
      alert(t.awardMonthly);
    }
  };

  const handleGiftPremiumSubmit = () => {
    if (selectedUser) {
      onGiftPremium(selectedUser);
      setSelectedUser('');
    } else {
      alert(t.selectUser);
    }
  };

  return (
    <div className="panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-cog mr-2"></i> {t.adminPanel}
      </h2>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{t.addNews}</h3>
        <input type="text" value={newNews.title} onChange={(e) => setNewNews({ ...newNews, title: e.target.value })} placeholder="Sarlavha" />
        <textarea value={newNews.content} onChange={(e) => setNewNews({ ...newNews, content: e.target.value })} placeholder="Kontent" rows="3"></textarea>
        <select value={newNews.type} onChange={(e) => setNewNews({ ...newNews, type: e.target.value })}>
          <option value="news">{t.news}</option>
          <option value="ad">{t.advertisements}</option>
        </select>
        <button onClick={handleAddNews} className="btn bg-blue-500 mt-2">{t.addNews}</button>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{t.addQuestion}</h3>
        <select value={newQuestion.grade} onChange={(e) => setNewQuestion({ ...newQuestion, grade: parseInt(e.target.value) })}>
          {Array.from({ length: 11 }, (_, i) => i + 1).map(grade => (
            <option key={grade} value={grade}>{grade}-sinf</option>
          ))}
        </select>
        <input type="text" value={newQuestion.subject} onChange={(e) => setNewQuestion({ ...newQuestion, subject: e.target.value })} placeholder="Fan" />
        <input type="text" value={newQuestion.question} onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })} placeholder="Savol" />
        {newQuestion.options.map((opt, index) => (
          <input
            key={index}
            type="text"
            value={opt}
            onChange={(e) => {
              const newOptions = [...newQuestion.options];
              newOptions[index] = e.target.value;
              setNewQuestion({ ...newQuestion, options: newOptions });
            }}
            placeholder={`Variant ${String.fromCharCode(65 + index)}`}
          />
        ))}
        <select value={newQuestion.correct} onChange={(e) => setNewQuestion({ ...newQuestion, correct: parseInt(e.target.value) })}>
          {newQuestion.options.map((_, index) => (
            <option key={index} value={index}>{String.fromCharCode(65 + index)}</option>
          ))}
        </select>
        <button onClick={handleAddQuestion} className="btn bg-blue-500 mt-2">{t.addQuestion}</button>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{t.viewReport}</h3>
        <table>
          <thead>
            <tr>
              <th>{t.name}</th>
              <th>{t.class}</th>
              <th>{t.points}</th>
            </tr>
          </thead>
          <tbody>
            {students.sort((a, b) => b.points - a.points).map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.class}</td>
                <td>{student.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{t.giftPremium}</h3>
        <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
          <option value="">{t.selectUser}</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
        <button onClick={handleGiftPremiumSubmit} className="btn bg-purple-500 mt-2">{t.giftPremium}</button>
      </div>
      <button onClick={handleDistributeAwards} className="btn bg-yellow-500">{t.awardMonthly}</button>
      <button onClick={() => alert(t.contactAdmin)} className="btn bg-teal-500 mt-2">{t.contactAdmin}</button>
    </div>
  );
};

const ChatSection = ({ userData, users, onSendMessage, onSendVoice, onSendMedia, onDeleteMessage, onNewChat }) => {
  const { t, language } = useContext(LanguageContext);
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [recording, setRecording] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, userId: 1, userName: "Ali Valiyev", content: "Salom!", type: "text", timestamp: "2025-08-05 15:00", chatId: 1 }
  ]);
  const [currentChatId, setCurrentChatId] = useState(1);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = language === 'uz' ? 'uz-UZ' : language === 'en' ? 'en-US' : 'ru-RU';
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results).map(result => result[0].transcript).join('');
        setMessage(transcript);
      };
      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setRecording(false);
        alert('Ovoz yozishda xatolik yuz berdi.');
      };
    }
    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [language]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        userId: users.find(u => u.name === userData.name)?.id || 0,
        userName: userData.name,
        content: message,
        type: "text",
        timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
        chatId: currentChatId
      };
      setMessages([...messages, newMessage]);
      onSendMessage(newMessage);
      setMessage('');
      alert(t.messageSent);
    }
  };

  const handleSendMedia = () => {
    if (selectedFile && (userData.premium || userData.role === 'admin')) {
      const newMessage = {
        id: messages.length + 1,
        userId: users.find(u => u.name === userData.name)?.id || 0,
        userName: userData.name,
        content: URL.createObjectURL(selectedFile),
        type: selectedFile.type.startsWith('image') ? 'image' : 'video',
        timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
        chatId: currentChatId
      };
      setMessages([...messages, newMessage]);
      onSendMedia(newMessage);
      setSelectedFile(null);
      alert(t.mediaSent);
    } else {
      alert(t.onlyPremiumMedia);
    }
  };

  const handleRecordVoice = () => {
    if (!recording && (userData.premium || userData.role === 'admin')) {
      if (recognitionRef.current) {
        setRecording(true);
        recognitionRef.current.start();
      }
    } else {
      setRecording(false);
      recognitionRef.current.stop();
      if (message.trim()) {
        const voiceMessage = {
          id: messages.length + 1,
          userId: users.find(u => u.name === userData.name)?.id || 0,
          userName: userData.name,
          content: message,
          type: "voice",
          timestamp: new Date().toISOString().slice(0, 19).replace('T', ' '),
          chatId: currentChatId
        };
        setMessages([...messages, voiceMessage]);
        onSendVoice(voiceMessage);
        setMessage('');
        alert(t.voiceSent);
      } else if (!userData.premium && userData.role !== 'admin') {
        alert(t.onlyPremiumMedia);
      }
    }
  };

  const handleDeleteMessage = (id, userId) => {
    if (userData.role === 'admin' || userId === (users.find(u => u.name === userData.name)?.id || 0)) {
      setMessages(messages.filter(msg => msg.id !== id));
      onDeleteMessage(id);
      alert(t.messageDeleted);
    } else {
      alert(t.onlyAdminDelete);
    }
  };

  return (
    <div className="chat-panel">
      <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-800">
        <i className="fas fa-comments mr-2"></i> {t.chat}
      </h2>
      <div className="mb-4 max-h-96 overflow-y-auto">
        {messages.filter(msg => msg.chatId === currentChatId).map(msg => (
          <div key={msg.id} className={`chat-message ${msg.userId === (users.find(u => u.name === userData.name)?.id || 0) ? 'bg-blue-100' : ''} ${userData.role === 'admin' ? 'admin' : ''}`}>
            <p><strong>{msg.userName}</strong> ({msg.timestamp})</p>
            {msg.type === 'text' && <p>{msg.content}</p>}
            {msg.type === 'voice' && <p><i className="fas fa-microphone"></i> [Voice: {msg.content}]</p>}
            {msg.type === 'image' && <img src={msg.content} className="chat-img" alt="chat media" />}
            {msg.type === 'video' && <video src={msg.content} className="chat-video" controls />}
            {(userData.role === 'admin' || msg.userId === (users.find(u => u.name === userData.name)?.id || 0)) && (
              <button onClick={() => handleDeleteMessage(msg.id, msg.userId)} className="btn bg-red-500 hover:bg-red-600 text-sm mt-2">{t.delete}</button>
            )}
          </div>
        ))}
      </div>
      {(userData.role === 'parent' || userData.role === 'admin' || userData.premium) && (
        <button onClick={onNewChat} className="btn bg-purple-500 mb-4">{t.newChat}</button>
      )}
      <div className="grid grid-cols-1 gap-4">
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="p-2" placeholder={t.chat} rows="3"></textarea>
        <div className="flex gap-2">
          <button onClick={handleSendMessage} className="btn bg-blue-500">{t.send}</button>
          {(userData.premium || userData.role === 'admin') && (
            <>
              <button
                onMouseDown={handleRecordVoice}
                onMouseUp={handleRecordVoice}
                className={`btn ${recording ? 'bg-red-500 hover:bg-red-600 recording' : 'bg-green-500 hover:bg-green-600'}`}
              >
                {recording ? t.stopRecording : t.recordVoice}
              </button>
              <input type="file" accept="image/*,video/*" onChange={(e) => setSelectedFile(e.target.files[0])} className="p-2" />
              <button onClick={handleSendMedia} className="btn bg-teal-500">{t.sendMedia}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const Menu = ({ setLanguage, setCurrentSection, userData }) => {
  const { t } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: t.news, icon: "fas fa-newspaper", section: "news" },
    { name: t.chat, icon: "fas fa-comments", section: "chat" },
    { name: t.registration, icon: "fas fa-user-plus", section: "registration" },
    { name: t.tests, icon: "fas fa-question-circle", section: "tests" },
    { name: t.studentPanel, icon: "fas fa-graduation-cap", section: "student", role: "student" },
    { name: t.teacherPanel, icon: "fas fa-chalkboard-teacher", section: "teacher", role: "teacher" },
    { name: t.parentPanel, icon: "fas fa-user-friends", section: "parent", role: "parent" },
    { name: t.adminPanel, icon: "fas fa-cog", section: "admin", role: "admin" },
    { name: t.menuProfile, icon: "fas fa-user", section: "profile" },
    { name: t.menuSettings, icon: "fas fa-cogs", section: "settings" }
  ];

  return (
    <>
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        <i className="fas fa-bars"></i>
      </div>
      <div className={`menu-panel ${isOpen ? 'open' : ''}`}>
        <h2 className="text-xl font-bold mb-4">{t.menu}</h2>
        <ul>
          {menuItems.map(item => (
            (!item.role || item.role === userData?.role) && (
              <li key={item.section} onClick={() => { setCurrentSection(item.section); setIsOpen(false); }}>
                <i className={`${item.icon} mr-2`}></i> {item.name}
              </li>
            )
          ))}
          <li>
            {t.menuLanguage}:
            <select onChange={(e) => setLanguage(e.target.value)} className="ml-2 p-1">
              <option value="uz">O‘zbek</option>
              <option value="en">English</option>
              <option value="ru">Русский</option>
            </select>
          </li>
        </ul>
      </div>
    </>
  );
};

const App = () => {
  const [userData, setUserData] = useState(null);
  const [students, setStudents] = useState([
    { id: 1, name: "Ali Valiyev", class: "8-A", points: 1200, profileImage: null, stickers: [], premium: false },
    { id: 2, name: "Zarina Usmonova", class: "9-B", points: 800, profileImage: null, stickers: [], premium: false }
  ]);
  const [users, setUsers] = useState([
    { id: 1, name: "Ali Valiyev", role: "student", email: "ali@example.com", status: "Faol", class: "8-A", profileImage: null, points: 1200, stickers: [], premium: false, children: [] },
    { id: 2, name: "Zarina Usmonova", role: "student", email: "zarina@example.com", status: "Faol", class: "9-B", profileImage: null, points: 800, stickers: [], premium: false, children: [] },
    { id: 3, name: "Zilola Saidova", role: "teacher", email: "zilola@example.com", status: "Faol", class: "", profileImage: null, points: 0, stickers: [], premium: false, children: [] },
    { id: 4, name: "Ahmadjon Rahimov", role: "admin", email: "ahmadjon@example.com", status: "Faol", class: "", profileImage: null, points: 0, stickers: [], premium: true, children: [] }
  ]);
  const [news, setNews] = useState(initialNews);
  const [questions, setQuestions] = useState(initialQuestions);
  const [language, setLanguage] = useState('uz');
  const [currentSection, setCurrentSection] = useState('news');
  const [chats, setChats] = useState([{ id: 1, name: "Umumiy Chat", members: users.map(u => u.id) }]);

  const handleRegister = (data) => {
    const newUser = {
      id: users.length + 1,
      name: data.name,
      role: data.role,
      email: data.emailOrPhone,
      status: "Faol",
      class: data.role === 'student' ? data.classGrade : "",
      profileImage: null,
      points: 0,
      stickers: [],
      premium: false,
      children: []
    };
    setUserData(newUser);
    if (data.role === 'student') {
      setStudents([...students, { ...newUser, id: students.length + 1 }]);
    }
    setUsers([...users, newUser]);
    setCurrentSection('news');
  };

  const handlePurchasePremium = () => {
    setUserData(prev => ({ ...prev, premium: true }));
    alert(translations[language].premiumPurchased);
  };

  const handleAddChild = (childId) => {
    if (childId && userData) {
      setUsers(users.map(user => 
        user.id === userData.id ? { ...user, children: [...user.children, parseInt(childId)] } : user
      ));
      alert(translations[language].userAdded);
    }
  };

  const handleNewChat = () => {
    if (userData && (userData.role === 'parent' || userData.role === 'admin' || userData.premium)) {
      const newChat = {
        id: chats.length + 1,
        name: `Chat ${chats.length + 1}`,
        members: [userData.id, ...userData.children]
      };
      setChats([...chats, newChat]);
      setCurrentChatId(newChat.id);
      alert(translations[language].newChat);
    }
  };

  const handleTestComplete = (userId, score) => {
    if (userId) {
      setStudents(students.map(student => 
        student.id === userId ? { ...student, points: student.points + score } : student
      ));
      setUsers(users.map(user => 
        user.id === userId ? { ...user, points: user.points + score } : user
      ));
    }
  };

  const handleGiftPremium = (userId) => {
    setUsers(users.map(user => 
      user.id === parseInt(userId) ? { ...user, premium: true } : user
    ));
    alert(translations[language].premiumGifted);
  };

  return (
    <LanguageContext.Provider value={{ t: translations[language], language, userData }}>
      <div className="min-h-screen bg-gray-100">
        <Menu setLanguage={setLanguage} setCurrentSection={setCurrentSection} userData={userData} />
        <div className="p-6">
          <NewsSection isPremium={userData?.premium || false} />
          <PremiumFeatures onPurchasePremium={handlePurchasePremium} />
          {currentSection === 'chat' && <ChatSection userData={userData || { name: "Guest", role: "guest", premium: false, id: 0 }} users={users} onSendMessage={() => {}} onSendVoice={() => {}} onSendMedia={() => {}} onDeleteMessage={() => {}} onNewChat={handleNewChat} />}
          {currentSection === 'registration' && <RegistrationPanel onRegister={handleRegister} />}
          {currentSection === 'tests' && userData && userData.role === 'student' && <TestSection onComplete={handleTestComplete} questions={questions} grade={userData.classGrade} userId={userData.id} />}
          {currentSection === 'parent' && userData?.role === 'parent' && <ParentPanel students={students} users={users} onAddChild={handleAddChild} onNewChat={handleNewChat} />}
          {currentSection === 'admin' && userData?.role === 'admin' && <AdminPanel students={students} users={users} news={news} setNews={setNews} questions={questions} setQuestions={setQuestions} onGiftPremium={handleGiftPremium} />}
          {currentSection === 'student' && userData?.role === 'student' && <div className="panel">O‘quvchi paneli (keyinroq ishlab chiqiladi)</div>}
          {currentSection === 'teacher' && userData?.role === 'teacher' && <div className="panel">O‘qituvchi paneli (keyinroq ishlab chiqiladi)</div>}
          {currentSection === 'profile' && <div className="panel">Profil sahifasi (keyinroq ishlab chiqiladi)</div>}
          {currentSection === 'settings' && <div className="panel">Sozlamalar sahifasi (keyinroq ishlab chiqiladi)</div>}
        </div>
      </div>
    </LanguageContext.Provider>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));