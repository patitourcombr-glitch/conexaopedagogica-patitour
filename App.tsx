
import React, { useState, useEffect } from 'react';
// Importações do Firebase via CDN para compatibilidade com o ambiente
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { SPEAKERS } from './constants.tsx';
import { RegistrationData, UserProfile } from './types.ts';

// 1. CONFIGURAÇÃO DO GOOGLE SHEETS
const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycbxQVMbrMgKAnh8hD8zlCOBenznxIFD_9biVscTWgTILA-rqYEYwbDCkim4Obo3wvhs/exec";

// 2. CONFIGURAÇÃO DO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyCCvDzWhGR70qKcyKIm4FX9Rz4yVvxZSF4",
  authDomain: "conexao-pedagogica.firebaseapp.com",
  projectId: "conexao-pedagogica",
  storageBucket: "conexao-pedagogica.firebasestorage.app",
  messagingSenderId: "373693598828",
  appId: "1:373693598828:web:2dc1876b1df95ffce85c49",
  measurementId: "G-TMSKNJ306D"
};

// Inicializa Firebase
let db: any = null;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (e) {
  console.error("Erro ao inicializar Firebase:", e);
}

const Header: React.FC = () => (
  <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 shadow-sm transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
      <img 
        src="https://i.ibb.co/B2zNMWRK/patitour-2026-01-26-T090205-198.png" 
        alt="Patitour Logo" 
        className="h-8 md:h-14 w-auto object-contain cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
      <div className="hidden lg:flex items-center space-x-2 text-patitour-green font-semibold text-sm">
         <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
         <span>Encontros Online • Sempre às 20h</span>
      </div>
      <a 
        href="#inscricao" 
        className="bg-patitour-green hover:bg-green-700 text-white px-4 py-2 md:px-6 md:py-2 rounded-full font-semibold text-xs md:text-base transition-all transform hover:scale-105 shadow-md"
      >
        Inscrição Gratuita
      </a>
    </div>
  </header>
);

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "5519997474575";
  const message = encodeURIComponent("Oi Pati! Estou na página do Conexão Pedagógica e gostaria de tirar algumas dúvidas sobre o evento. Pode me ajudar?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[60] bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 group flex items-center space-x-2"
      aria-label="Falar no WhatsApp"
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-xs md:text-sm">
        Dúvidas? Fale com a Pati
      </span>
      <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.481 5.229 3.481 8.404c0 6.556-5.332 11.888-11.888 11.888-2.003 0-3.963-.505-5.7-1.467l-6.305 1.702zm6.75-3.19c1.513.902 3.39 1.437 5.138 1.437 5.385 0 9.77-4.385 9.77-9.77 0-2.608-1.015-5.059-2.859-6.903s-4.295-2.859-6.903-2.859c-5.385 0-9.77 4.385-9.77 9.77 0 1.836.513 3.633 1.485 5.215l-1.004 3.665 3.771-.914zm11.234-7.114c-.11-.183-.404-.294-.7-.442-.294-.146-1.745-.86-2.021-.959-.275-.1-.476-.146-.677.147-.202.293-.77.959-.944 1.154-.174.197-.348.22-.642.074-.294-.148-1.242-.458-2.365-1.461-.874-.78-1.464-1.744-1.636-2.038-.172-.293-.018-.452.128-.599.133-.132.294-.347.44-.52.147-.173.197-.294.294-.49.098-.196.05-.367-.025-.515-.075-.147-.677-1.632-.927-2.232-.243-.584-.49-.504-.677-.514-.174-.01-.375-.011-.577-.011s-.532.076-.81.378c-.278.303-1.061 1.038-1.061 2.532s1.088 2.943 1.235 3.141c.148.197 2.144 3.271 5.19 4.585.724.312 1.291.498 1.73.638.728.231 1.391.198 1.915.12.584-.087 1.745-.713 1.992-1.402.247-.689.247-1.281.173-1.402z"/>
      </svg>
    </a>
  );
};

const Hero: React.FC = () => {
  const handleProfileSelection = (profile: UserProfile) => {
    window.dispatchEvent(new CustomEvent('setProfile', { detail: profile }));
    setTimeout(() => {
      const element = document.getElementById('inscricao');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <section className="relative pt-20 md:pt-28 pb-8 md:pb-12 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex flex-col items-center space-y-6 md:space-y-10">
          <div className="relative group w-full">
            <img 
              src="https://i.ibb.co/HDX4BHkB/REESCREVA-SE-46.png" 
              alt="Banner Conexão Pedagógica" 
              className="w-full max-w-5xl mx-auto rounded-2xl md:rounded-3xl shadow-lg md:shadow-xl border border-gray-100 transition-transform duration-700"
            />
          </div>
          
          <div className="max-w-4xl space-y-4 md:space-y-6">
            <div className="inline-flex items-center px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-green-50 text-patitour-green font-bold text-[10px] md:text-sm tracking-wide uppercase">
              100% ONLINE • SEMPRE ÀS 20h
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-patitour-dark leading-tight tracking-tight font-heading px-2">
              Uma jornada de inspiração para quem educa e para quem cuida.
            </h1>
            <p className="text-base md:text-xl text-gray-600 italic leading-relaxed max-w-3xl mx-auto px-4">
              "Encontros gratuitos para elevar a prática pedagógica e fortalecer o vínculo entre escola e família."
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4">
              <button 
                onClick={() => handleProfileSelection('educador')}
                className="w-full sm:w-auto bg-patitour-green hover:bg-green-700 text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                SOU EDUCADOR
              </button>
              <button 
                onClick={() => handleProfileSelection('pai_mae')}
                className="w-full sm:w-auto bg-white border-2 border-patitour-dark text-patitour-dark hover:bg-patitour-dark hover:text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg transition-all transform hover:scale-105"
              >
                SOU PAI / MÃE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RegistrationForm: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>('educador');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', schoolLocation: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const handleSetProfile = (e: any) => {
      setProfile(e.detail as UserProfile);
    };
    window.addEventListener('setProfile', handleSetProfile);
    return () => window.removeEventListener('setProfile', handleSetProfile);
  }, []);

  const formatPhone = (value: string) => {
    const nums = value.replace(/\D/g, '');
    if (nums.length <= 11) {
      let masked = nums;
      if (nums.length > 2) masked = `(${nums.slice(0, 2)}) ${nums.slice(2)}`;
      if (nums.length > 7) {
        masked = `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`;
      }
      return masked;
    }
    return value.slice(0, 15);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    if (e.target.value.replace(/\D/g, '').length <= 11) {
      setFormData({...formData, phone: formatted});
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const payload = { ...formData, profile };
      
      // 1. SALVAR NO GOOGLE SHEETS
      const jsonString = JSON.stringify(payload);
      const blob = new Blob([jsonString], { type: 'text/plain' });

      const sheetsPromise = fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        cache: 'no-cache',
        body: blob,
      });

      // 2. SALVAR NO FIREBASE
      let firebasePromise = Promise.resolve();
      if (db) {
        firebasePromise = addDoc(collection(db, "inscricoes"), {
          ...payload,
          timestamp: serverTimestamp(),
          origem: 'web_form'
        });
      }

      await Promise.allSettled([sheetsPromise, firebasePromise]);

      setStatus('success');
      setFormData({ name: '', phone: '', email: '', schoolLocation: '' });
      setTimeout(() => setStatus('idle'), 5000);
      
    } catch (error) {
      console.error('Erro geral na inscrição:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="inscricao" className="py-12 md:py-24 bg-patitour-dark text-white relative scroll-mt-20">
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
        <img src="https://i.ibb.co/B2zNMWRK/patitour-2026-01-26-T090205-198.png" alt="pattern" className="w-full h-full object-cover scale-150" />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6 md:space-y-8 lg:sticky lg:top-32">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight font-heading">
              Faça parte desta <span className="text-patitour-green">Conexão.</span>
            </h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              {profile === 'educador' 
                ? "Educador, este é o seu espaço para recarregar as energias e trocar experiências com os melhores especialistas do mercado."
                : "Pai e Mãe, entender o universo escolar é o primeiro passo para apoiar o desenvolvimento do seu filho. Participe conosco!"}
            </p>
            <div className="flex items-start md:items-center space-x-4 p-4 md:p-5 bg-white/5 rounded-2xl border border-white/10">
              <div className="bg-patitour-green p-2 md:p-3 rounded-xl shrink-0 mt-1 md:mt-0">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              </div>
              <p className="text-xs md:text-sm">Inscrição segura. Enviaremos o link dos encontros, no dia do evento, via e-mail e WhatsApp.</p>
            </div>
          </div>

          <div className="bg-white p-1.5 md:p-2 rounded-[32px] md:rounded-[40px] shadow-2xl text-patitour-dark overflow-hidden">
            <div className="flex p-1.5 md:p-2 gap-1.5 md:gap-2 bg-gray-100 rounded-[28px] md:rounded-[36px] m-2 md:m-4">
              <button 
                onClick={() => setProfile('educador')}
                className={`flex-1 py-3 md:py-4 rounded-[24px] md:rounded-[30px] font-bold text-xs md:text-sm transition-all font-heading ${profile === 'educador' ? 'bg-patitour-green text-white shadow-lg' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                SOU EDUCADOR
              </button>
              <button 
                onClick={() => setProfile('pai_mae')}
                className={`flex-1 py-3 md:py-4 rounded-[24px] md:rounded-[30px] font-bold text-xs md:text-sm transition-all font-heading ${profile === 'pai_mae' ? 'bg-patitour-green text-white shadow-lg' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                SOU PAI / MÃE
              </button>
            </div>

            <div className="p-6 md:p-10 pt-4 md:pt-6">
              <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center font-heading text-patitour-green">
                {profile === 'educador' ? 'Inscrição para Educadores' : 'Inscrição para Pais'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label className="block text-xs md:text-sm font-semibold mb-2 text-gray-700">Nome Completo</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:border-patitour-green focus:ring-2 focus:ring-patitour-green/20 outline-none transition-all text-sm md:text-base"
                    placeholder="Seu nome"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-xs md:text-sm font-semibold mb-2 text-gray-700">WhatsApp</label>
                    <input 
                      required
                      type="tel" 
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="w-full px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:border-patitour-green focus:ring-2 focus:ring-patitour-green/20 outline-none transition-all text-sm md:text-base"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-semibold mb-2 text-gray-700">E-mail</label>
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:border-patitour-green focus:ring-2 focus:ring-patitour-green/20 outline-none transition-all text-sm md:text-base"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-semibold mb-2 text-gray-700">
                    {profile === 'educador' ? 'Leciona em qual escola e cidade:' : 'Meu filho(a) estuda em qual escola e cidade:'}
                  </label>
                  <input 
                    required
                    type="text" 
                    value={formData.schoolLocation}
                    onChange={(e) => setFormData({...formData, schoolLocation: e.target.value})}
                    className="w-full px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200 focus:border-patitour-green focus:ring-2 focus:ring-patitour-green/20 outline-none transition-all text-sm md:text-base"
                    placeholder="Nome da escola e cidade"
                  />
                </div>
                
                <button 
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl text-white font-bold text-base md:text-lg shadow-xl transform hover:scale-[1.02] active:scale-95 transition-all
                    ${status === 'loading' ? 'bg-gray-400 cursor-not-allowed' : 'bg-patitour-green hover:bg-green-700'}`}
                >
                  {status === 'loading' ? 'PROCESSANDO...' : 'GARANTIR MINHA VAGA GRATUITA'}
                </button>
                
                {status === 'success' && (
                  <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                      <p className="text-green-700 font-semibold text-center text-sm md:text-base">🎉 Inscrição confirmada!</p>
                  </div>
                )}
                {status === 'error' && (
                  <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                    <p className="text-red-500 font-semibold text-center text-sm">Ops! Ocorreu um erro ao salvar. Tente novamente.</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features: React.FC = () => (
  <section className="py-12 md:py-24 bg-patitour-light">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 md:text-patitour-dark font-heading">Por que participar?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
        {[
          {
            title: "Online e Ao Vivo",
            desc: "Participe de qualquer lugar, sempre às 20h, direto no seu dispositivo.",
            icon: <svg className="w-6 h-6 md:w-8 md:h-8 text-patitour-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
          },
          {
            title: "Conexão Real",
            desc: "Um espaço de diálogo entre escola, família e grandes especialistas.",
            icon: <svg className="w-6 h-6 md:w-8 md:h-8 text-patitour-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          },
          {
            title: "Certificado",
            desc: "Comprovação de participação para enriquecer seu currículo profissional.",
            icon: <svg className="w-6 h-6 md:w-8 md:h-8 text-patitour-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          }
        ].map((f, i) => (
          <div key={i} className="p-6 md:p-8 bg-white rounded-2xl md:rounded-3xl shadow-lg border-b-4 border-patitour-green hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
               {f.icon}
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-4 font-heading">{f.title}</h3>
            <p className="text-sm md:text-base text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Speakers: React.FC = () => (
  <section id="programacao" className="py-12 md:py-24 bg-white scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-10 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-patitour-dark mb-4 font-heading tracking-tight">Cronograma de Encontros</h2>
        <p className="text-sm md:text-lg text-gray-500 max-w-2xl mx-auto italic leading-relaxed">
          "Temas que conectam sala de aula e vida familiar.<br className="hidden md:block" />
          <span className="text-patitour-green font-bold">Todos os encontros são online, sempre às 20h.</span>"
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {SPEAKERS.map((speaker, idx) => (
          <div key={idx} className="group flex flex-col bg-white rounded-3xl p-5 md:p-6 border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 transform md:hover:-translate-y-2">
            <div className="relative mb-5 md:mb-6 overflow-hidden rounded-2xl aspect-square">
              <img src={speaker.imageUrl} alt={speaker.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-3 left-3 bg-patitour-green/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] md:text-xs font-bold shadow-lg">
                {speaker.date}
              </div>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-patitour-green mb-1 font-heading uppercase tracking-wide">{speaker.name}</h3>
            <p className="text-[10px] md:text-sm font-bold text-patitour-dark mb-3 uppercase tracking-wider">{speaker.topic}</p>
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-4 flex-grow">{speaker.description}</p>
            
            {speaker.instagram && (
              <a 
                href={`https://instagram.com/${speaker.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center space-x-2 text-patitour-green font-semibold text-xs md:text-sm hover:underline"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771-4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>{speaker.instagram}</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pushpin: React.FC<{ color: string }> = ({ color }) => {
  return (
    <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-8 h-10 select-none pointer-events-none">
      {/* 3D Diagonal Shadow of the pin */}
      <div className="absolute top-2 left-3 w-6 h-8 opacity-20 filter blur-[1px] rotate-12 scale-x-[0.6] origin-top-left">
        <svg width="24" height="36" viewBox="0 0 24 36" fill="black">
          <circle cx="12" cy="7" r="5" />
          <path d="M7 11V16C7 18 19 20 12 20C5 20 7 18 7 16V11Z" />
          <rect x="11" y="20" width="2" height="15" />
        </svg>
      </div>

      {/* Actual Pushpin */}
      <svg width="24" height="36" viewBox="0 0 24 36" fill="none" className="relative drop-shadow-[1px_2px_1px_rgba(0,0,0,0.15)]">
        {/* Needle */}
        <rect x="11.5" y="18" width="1" height="12" fill="#cbd5e1" />
        <path d="M11.5 30L12 34L12.5 30H11.5Z" fill="#94a3b8" />
        
        {/* Pin Head */}
        <ellipse cx="12" cy="6" rx="4.5" ry="3.5" fill={color} />
        {/* Inner glow on head */}
        <ellipse cx="11.5" cy="5.5" rx="2" ry="1" fill="#ffffff" opacity="0.4" />

        {/* Pin Body */}
        <path d="M8 8.5C8 8.5 16 8.5 16 8.5V14C16 16.5 18 18 12 18C6 18 8 16.5 8 14V8.5Z" fill={color} />
        {/* Highlight line */}
        <path d="M9.5 9.5V14" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        {/* Base rim */}
        <ellipse cx="12" cy="18" rx="4" ry="1.5" fill={color} />
      </svg>
    </div>
  );
};

const InstagramSection: React.FC = () => {
  const sessions = [
    { 
      date: "13 de Agosto", 
      time: "20h", 
      rotate: "-rotate-2", 
      pinColor: "#649e59",
      speakerName: "ADRIANA BUENO MARQUES",
      imageUrl: "https://i.ibb.co/ycnv5nVn/dri.png",
      instagram: "@adrianabuenom.psicopedagoga",
      topic: "Alfabetização sem neura: como ajudar seu filho nessa fase"
    },
    { 
      date: "26 de Agosto", 
      time: "20h", 
      rotate: "rotate-[1.5deg]", 
      pinColor: "#c2410c",
      speakerName: "REGIANE BARBOSA",
      imageUrl: "https://i.ibb.co/zh96Swym/patitour-2026-01-26-T095014-019.png",
      instagram: "@regianebarbosalemes",
      topic: "6 passos para fazer uma criança gostar de ler"
    },
    { 
      date: "15 de Setembro", 
      time: "20h", 
      rotate: "-rotate-[1deg]", 
      pinColor: "#b45309",
      speakerName: "SHIRLEY SOARES",
      imageUrl: "https://i.ibb.co/1JXLkN4W/patitour-2026-01-26-T093217-078.png",
      instagram: "@shirleysoaresmestrereiki",
      topic: "Ansiedade: um sinal de alerta ou um aliado?"
    },
    { 
      date: "30 de Setembro", 
      time: "20h", 
      rotate: "rotate-2", 
      pinColor: "#0f766e",
      speakerName: "FABRINE FERNANDES",
      imageUrl: "https://i.ibb.co/qY7r18hs/patitour-2026-01-26-T093401-916.png",
      instagram: "@psicofabrinefernandes",
      topic: "TEA na sala de aula (Tenho um aluno com características TEA. E agora?)"
    },
    { 
      date: "07 de Outubro", 
      time: "20h", 
      rotate: "-rotate-[1.5deg]", 
      pinColor: "#15803d",
      speakerName: "RHUANA CATARINA",
      imageUrl: "https://i.ibb.co/3YRWMWbt/rhuana.jpg",
      instagram: "@livrosecienciabr",
      topic: "Livros paradidáticos: indicações e sugestões de utilização"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#f8f9fa] to-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-50 border border-green-100 px-4 md:px-6 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold tracking-wide uppercase mb-4 text-patitour-green">
            <svg className="w-4 h-4 text-patitour-green animate-pulse" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771-4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span>Agora também no Instagram!</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-patitour-dark mb-4 font-heading tracking-tight leading-tight">
            Conexão Pedagógica: <span className="text-patitour-green">Instagram Lives</span>
          </h2>
          <p className="text-sm md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Uma temporada exclusiva de bate-papos rápidos e práticos para apoiar as famílias e educadores nos desafios reais do dia a dia. Confira nossa programação do segundo semestre e salve as datas!
          </p>
        </div>

        {/* Pinboard Grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-10 max-w-5xl mx-auto px-2">
          {sessions.map((session, index) => (
            <div 
              key={index} 
              className={`w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.7rem)] relative bg-[#FCFAF5] p-5 pt-8 pb-6 rounded-md shadow-lg transition-all duration-300 ${session.rotate} hover:rotate-0 hover:scale-105 hover:shadow-2xl hover:z-10 group border border-green-100/30`}
            >
              {/* Pushpin at top */}
              <Pushpin color={session.pinColor} />

              {/* Photo placeholder or Speaker Image */}
              {session.imageUrl ? (
                <div className="w-full aspect-[4/3] relative rounded-lg overflow-hidden mb-4 shadow-sm border border-gray-100/40 bg-gray-50 flex items-center justify-center">
                  <img 
                    src={session.imageUrl} 
                    alt={session.speakerName} 
                    className="w-full h-full object-cover object-top"
                  />
                  {session.instagram && (
                    <div className="absolute bottom-2 right-2 bg-black/75 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[9px] font-semibold flex items-center space-x-1">
                      <span>📸</span>
                      <span>{session.instagram}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full aspect-[4/3] bg-white border border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center p-3 text-center mb-4 text-gray-400 group-hover:border-patitour-green/50 group-hover:text-patitour-green transition-colors">
                  <svg className="w-8 h-8 mb-1 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">Foto do Palestrante</span>
                  <span className="text-[9px] text-gray-400 font-normal">Espaço Reservado</span>
                </div>
              )}

              {/* Date & Time badge */}
              <div className="flex items-center justify-between mb-4 border-b border-gray-100/80 pb-2.5">
                <div className="bg-green-50 text-patitour-green font-bold px-2.5 py-1 rounded text-[11px] tracking-wide uppercase">
                  📅 {session.date}
                </div>
                <div className="bg-patitour-green/10 text-patitour-green font-bold px-2 py-1 rounded text-[11px]">
                  ⏰ {session.time}
                </div>
              </div>

              {/* Form fields */}
              <div className="space-y-3.5 text-left">
                <div>
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Palestrante</label>
                  <div className="text-xs md:text-sm font-semibold text-patitour-dark border-b border-dotted border-gray-200 pb-1 mt-0.5">
                    {session.speakerName}
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Tema do Bate-Papo</label>
                  <div className="text-xs md:text-sm font-medium text-gray-600 leading-snug border-b border-dotted border-gray-200 pb-2 mt-0.5 min-h-[44px] flex items-end">
                    {session.topic || "A definir tema..."}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-14 md:mt-18 text-center px-4">
          <a 
            href="https://www.instagram.com/patitour" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-patitour-green hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-sm md:text-base transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771-4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span className="font-heading">Siga @patitour e ative as notificações!</span>
          </a>
        </div>
      </div>
    </section>
  );
};

const HostSection: React.FC = () => (
  <section className="py-12 md:py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
        <div className="w-full lg:w-1/2 space-y-6 md:space-y-8 order-2 lg:order-1">
          <div className="inline-block px-4 py-1.5 rounded-full bg-green-50 text-patitour-green font-bold text-[10px] md:text-xs tracking-widest uppercase">
            Sua Anfitriã
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-patitour-dark font-heading leading-tight">
            Conheça sua anfitriã: <span className="text-patitour-green">Pati</span>
          </h2>
          
          <div className="space-y-4 md:space-y-6 text-gray-600 text-base md:text-lg leading-relaxed">
            <p>
              Pati é o nome por trás da <strong>Patitour</strong>, agência referência em turismo pedagógico há mais de duas décadas. Empresária de múltiplos talentos e apaixonada por descobrir novos destinos, ela construiu uma carreira sólida transformando viagens em experiências reais de aprendizado e transformação.
            </p>
            <p>
              Sua bagagem vai muito além do turismo: Pati é <strong>Psicanalista, Escritora e estudiosa das ferramentas de PNL</strong>. Essa combinação única de visão estratégica e sensibilidade humana permite que ela conduza este evento com um olhar atento ao desenvolvimento pessoal e profissional.
            </p>
            <div className="p-5 md:p-6 bg-patitour-light rounded-2xl md:rounded-3xl border-l-4 border-patitour-green italic text-sm md:text-base">
              "Como sua apresentadora, Pati utilizará toda a sua experiência em comunicação e eventos para conectar ideias, mediar conversas e garantir que cada palestra seja uma jornada inspiradora e inesquecível para você."
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative group order-1 lg:order-2 flex flex-col items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-patitour-green/10 rounded-[40px] blur-2xl group-hover:bg-patitour-green/20 transition-all duration-500"></div>
            <img 
              src="https://i.ibb.co/PGKhXhKD/patitour-2026-01-26-T115539-659.png" 
              alt="Pati - Anfitriã Patitour" 
              className="relative w-full max-sm:max-w-xs mx-auto rounded-3xl md:rounded-[32px] shadow-2xl border-4 border-white transform transition-transform duration-700"
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 md:gap-6">
            <a 
              href="https://instagram.com/patitour" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-patitour-green font-semibold text-sm md:text-base hover:text-green-700 transition-colors group/insta"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 group-hover/insta:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771-4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="font-heading border-b border-patitour-green/30">@patitour</span>
            </a>
            <a 
              href="https://instagram.com/pati.blog.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-patitour-green font-semibold text-sm md:text-base hover:text-green-700 transition-colors group/insta"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 group-hover/insta:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771-4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="font-heading border-b border-patitour-green/30">@pati.blog.br</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutPatitour: React.FC = () => (
  <section className="py-12 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 text-center md:text-left">
        <div className="w-full md:w-1/3">
          <img 
            src="https://i.ibb.co/B2zNMWRK/patitour-2026-01-26-T090205-198.png" 
            alt="Patitour" 
            className="w-full max-w-[200px] md:max-w-[280px] mx-auto opacity-80"
          />
        </div>
        <div className="w-full md:w-2/3 space-y-4 md:space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-patitour-dark font-heading">Nossa Missão</h2>
          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            A <strong>Patitour Turismo Pedagógico</strong> acredita que a educação acontece em todos os lugares. Somos especialistas em transformar o mundo em uma sala de aula viva.
          </p>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            O <strong>Conexão Pedagógica</strong> é o nosso presente para a comunidade escolar: um ciclo de palestras de alto nível para fortalecer os pilares da educação moderna.
          </p>
          <a href="https://www.PATITOUR.com.br" target="_blank" rel="noopener noreferrer" className="inline-block text-patitour-green font-bold border-b-2 border-patitour-green pb-1 hover:text-green-700 transition-colors text-sm md:text-base">
            Visite nosso site: www.PATITOUR.com.br
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="py-8 md:py-12 bg-gray-50 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <img 
        src="https://i.ibb.co/B2zNMWRK/patitour-2026-01-26-T090205-198.png" 
        alt="Logo" 
        className="h-8 md:h-10 mx-auto mb-6 md:mb-8 opacity-40"
      />
      <p className="text-gray-400 text-[10px] md:text-sm">© {new Date().getFullYear()} Patitour Turismo Pedagógico. Todos os direitos reservados.</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-white selection:bg-patitour-green selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
          <div className="bg-green-50 border-l-4 md:border-l-8 border-patitour-green p-6 md:p-12 rounded-xl md:rounded-2xl shadow-sm italic text-gray-700 text-lg md:text-2xl leading-relaxed">
            Educação é uma jornada compartilhada. No Conexão Pedagógica, unimos o conhecimento acadêmico dos educadores com o amor e cuidado das famílias para criar um futuro mais brilhante para nossas crianças.
            <br/><br/>
            Junte-se a nós nesse evento online e descubra como podemos trabalhar juntos para apoiar o desenvolvimento das nossas crianças e adolescentes.
          </div>
        </div>

        <Features />
        <Speakers />
        <RegistrationForm />
        <InstagramSection />
        <HostSection />
        
        <div className="bg-patitour-light py-12 md:py-20 border-y border-gray-100">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <p className="text-lg md:text-3xl font-heading font-medium text-patitour-dark leading-relaxed">
                  "Seja você educador ou responsável,<br className="hidden md:block" /> há um lugar para você aqui.<br/><span className="text-patitour-green font-bold">Conecte-se conosco!</span>"
                </p>
            </div>
        </div>

        <AboutPatitour />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
