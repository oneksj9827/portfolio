import React from 'react';

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-purple-500 selection:text-white font-sans">
      
      {/* =========================================
          1. Hero Section: 첫인상
      ========================================= */}
      <section className="relative h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
        {/* 배경 효과 */}
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        </div>

        <div className="z-10 text-center max-w-4xl px-4">
          <h2 className="text-sm md:text-base font-bold text-gray-400 tracking-[0.3em] mb-6 uppercase">
            Portfolio
          </h2>
          <h1 className="text-5xl md:text-8xl font-black leading-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
            안녕하세요,<br />
            <span className="text-white">강순재</span>입니다.
          </h1>
          <div className="relative inline-block mb-12">
            <p className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 italic">
              "Break your limit"
            </p>
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-70"></div>
          </div>
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
            한계를 뛰어넘어 새로운 가능성을 증명하는 사람.<br/>
            공학적 사고와 비즈니스 감각의 결합을 지향합니다.
          </p>
          
          {/* Hero 버튼 */}
          <div className="flex gap-4 justify-center">
             <a href="#contact" className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition">
                Contact Me
             </a>
          </div>
        </div>
      </section>

      {/* =========================================
          2. About Section: 정체성
      ========================================= */}
      <section className="py-20 px-4 md:px-20 max-w-7xl mx-auto border-t border-gray-800">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Who is <span className="text-purple-400">Soonjae?</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 hover:border-purple-500 transition duration-300">
            <div className="text-4xl mb-4">🎓</div>
            <h3 className="text-xl font-bold mb-4">Education</h3>
            <ul className="space-y-3 text-gray-400">
              <li><span className="text-white font-semibold block">KAIST (한국과학기술원)</span>생명화학공학과 (2023~)</li>
              <li><span className="text-white font-semibold block">부산일과학고등학교</span>조기 졸업 (2021~2022)</li>
            </ul>
          </div>
          <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition duration-300">
            <div className="text-4xl mb-4">💼</div>
            <h3 className="text-xl font-bold mb-4">Business Insight</h3>
            <p className="text-gray-400 leading-relaxed">
              <span className="text-white font-semibold">DB재단 경영스쿨 전체 2등</span><br/>
              경영 전공생들과 경쟁하여 기술을 시장의 언어로 풀어내는 능력을 증명했습니다.
            </p>
          </div>
          <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 hover:border-green-500 transition duration-300">
            <div className="text-4xl mb-4">🔥</div>
            <h3 className="text-xl font-bold mb-4">Discipline</h3>
            <p className="text-gray-400 leading-relaxed">
              <span className="text-white font-semibold">KAORI (수영 동아리)</span><br/>
              2년간 매일 05:30 기상, 2km 수영.<br/>
              신입(2023)에서 임원진(2024)까지 꾸준함 입증.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          3. Experience Section: 타임라인
      ========================================= */}
      <section className="py-20 px-4 md:px-20 max-w-5xl mx-auto border-t border-gray-800">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Journey of <span className="text-blue-400">Challenge</span>
        </h2>

        <div className="space-y-12 relative border-l-2 border-gray-800 ml-4 md:ml-0 pl-8 md:pl-0">
          
          {/* 2025 Fall (Early) */}
          <div className="relative md:flex items-start group">
            <div className="hidden md:block w-32 text-right pr-8 pt-1 text-gray-500 font-mono">2025 Fall</div>
            <div className="absolute left-[-41px] md:left-[-9px] top-1 w-5 h-5 rounded-full bg-gray-700 border-4 border-black group-hover:bg-green-500 transition"></div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Climate Ideathon</h3>
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold text-green-400 bg-green-400/10 rounded-full border border-green-400/20">3등상 수상</span>
              <p className="text-gray-400 leading-relaxed">
                데이터센터 열 관리 및 냉각 시스템 솔루션(액침 냉각) 제안.
              </p>
            </div>
          </div>

          {/* 2025 Summer (Combined) */}
          <div className="relative md:flex items-start group">
            <div className="hidden md:block w-32 text-right pr-8 pt-1 text-gray-500 font-mono">2025 Summer</div>
            <div className="absolute left-[-41px] md:left-[-9px] top-1 w-5 h-5 rounded-full bg-gray-700 border-4 border-black group-hover:bg-purple-500 transition"></div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Research & Competition</h3>
              <ul className="list-disc list-inside text-gray-400 space-y-2 mt-2">
                <li><span className="text-white font-bold">ACE4G 대회:</span> 우간다 구리 오염 해결을 위한 Biochar 솔루션 제안.</li>
                <li><span className="text-white font-bold">개별 연구:</span> CO2RR 반응 선택성 향상 및 연료전지 메커니즘 보조 연구.</li>
              </ul>
            </div>
          </div>

          {/* 2025 General */}
          <div className="relative md:flex items-start group">
            <div className="hidden md:block w-32 text-right pr-8 pt-1 text-gray-500 font-mono">2025</div>
            <div className="absolute left-[-41px] md:left-auto md:right-[calc(100%-1px)] top-1 w-5 h-5 rounded-full bg-blue-500 border-4 border-black group-hover:scale-125 transition"></div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">AIChE KAIST</h3>
              <p className="text-gray-400 leading-relaxed">
                Chem-E-Car 배터리팀 활동.<br/>
                현재 사회복무요원 대기 상태이나, <span className="text-blue-400 font-bold">2026년 팀장으로 복귀하여 MIT 대회 출전 목표.</span>
              </p>
            </div>
          </div>

          {/* 2024 */}
          <div className="relative md:flex items-start group">
            <div className="hidden md:block w-32 text-right pr-8 pt-1 text-gray-500 font-mono">2024</div>
            <div className="absolute left-[-41px] md:left-[-9px] top-1 w-5 h-5 rounded-full bg-gray-700 border-4 border-black group-hover:bg-white transition"></div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">KAORI Executive</h3>
              <p className="text-gray-400 leading-relaxed">
                KAIST 수영 동아리 임원진 활동. 리더십과 조직 운영 경험 축적.
              </p>
            </div>
          </div>

          {/* 2023 Late Fall */}
          <div className="relative md:flex items-start group">
            <div className="hidden md:block w-32 text-right pr-8 pt-1 text-gray-500 font-mono">2023 Fall</div>
            <div className="absolute left-[-41px] md:left-[-9px] top-1 w-5 h-5 rounded-full bg-yellow-600 border-4 border-black group-hover:scale-125 transition"></div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">CYYP Project</h3>
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold text-yellow-400 bg-yellow-400/10 rounded-full border border-yellow-400/20">새내기 전체 3위</span>
              <p className="text-gray-400 leading-relaxed">
                1년간의 목표 달성 및 프로젝트 수행 평가에서 수영 동아리 활약 등을 인정받아 수상.
              </p>
            </div>
          </div>

          {/* 2023 Summer */}
          <div className="relative md:flex items-start group">
            <div className="hidden md:block w-32 text-right pr-8 pt-1 text-gray-500 font-mono">2023 Summer</div>
            <div className="absolute left-[-41px] md:left-[-9px] top-1 w-5 h-5 rounded-full bg-yellow-600 border-4 border-black group-hover:scale-125 transition"></div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">DB Enterprise School</h3>
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold text-yellow-400 bg-yellow-400/10 rounded-full border border-yellow-400/20">전체 2등상 (우수상)</span>
              <p className="text-gray-400 leading-relaxed">
                경영 시뮬레이션 대회. 공학도임에도 불구하고 탁월한 비즈니스 모델 구축 능력을 증명.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          4. Vision Section: 미래 로드맵
      ========================================= */}
      <section className="py-20 px-4 md:px-20 max-w-7xl mx-auto border-t border-gray-800 bg-gradient-to-b from-black to-gray-900">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
          Future <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Roadmap</span>
        </h2>
        <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          멈추지 않는 도전. 강순재의 다음 스텝은 이미 설계되어 있습니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-white transition group">
            <div className="text-sm text-blue-400 font-bold mb-2 uppercase tracking-wider">Now ~ 2026.02</div>
            <h3 className="text-xl font-bold text-white mb-3">The Turning Point</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                12월 1일 병역 면제 판정 예정
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                스타트업 챌린지 (12/5 본선 목표)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                영어 역량 집중 강화 (몰입)
              </li>
            </ul>
          </div>

          <div className="bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-white transition group">
            <div className="text-sm text-purple-400 font-bold mb-2 uppercase tracking-wider">2026 (Return)</div>
            <h3 className="text-xl font-bold text-white mb-3">Academic & Leadership</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                KAIST 3학년 2학기 복학
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                AIChE 팀장: MIT 대회 준비
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                예비 창업 포트폴리오 구체화
              </li>
            </ul>
          </div>

          <div className="bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-white transition group">
            <div className="text-sm text-pink-400 font-bold mb-2 uppercase tracking-wider">Global Experience</div>
            <h3 className="text-xl font-bold text-white mb-3">Beyond Borders</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                해외 교환학생 / 인턴십 (6개월+)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                글로벌 비즈니스 환경 경험
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                다양한 문화권에서의 네트워킹
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-purple-900 p-6 rounded-xl border border-blue-500/50 hover:scale-105 transition shadow-lg shadow-blue-900/20">
            <div className="text-sm text-white/70 font-bold mb-2 uppercase tracking-wider">Ultimate Goal</div>
            <h3 className="text-2xl font-black text-white mb-3 italic">Overseas Grad School</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              학사 졸업 후 해외 명문 대학원 진출.<br/>
              공학적 깊이와 글로벌 시야를 갖춘 리더로 성장하여 세상에 임팩트를 주는 것.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          5. Contact Section: 하단 정보 (New!)
      ========================================= */}
      <footer id="contact" className="py-20 px-4 text-center border-t border-gray-800 bg-black">
        <h2 className="text-3xl md:text-5xl font-bold mb-12">Let's <span className="text-gray-500">Connect</span></h2>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-4xl mx-auto">
          {/* Email */}
          <a href="mailto:ksj9827@kaist.ac.kr" className="flex items-center gap-3 px-8 py-4 bg-white/5 rounded-full hover:bg-white/10 border border-white/10 hover:border-white/30 transition w-full md:w-auto justify-center group">
            <span className="text-2xl">✉️</span>
            <div className="text-left">
              <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Email</div>
              <div className="text-white group-hover:text-blue-400 transition">ksj9827@kaist.ac.kr</div>
            </div>
          </a>

          {/* Phone */}
          <a href="tel:+821045719827" className="flex items-center gap-3 px-8 py-4 bg-white/5 rounded-full hover:bg-white/10 border border-white/10 hover:border-white/30 transition w-full md:w-auto justify-center group">
            <span className="text-2xl">📱</span>
            <div className="text-left">
              <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Phone</div>
              <div className="text-white group-hover:text-green-400 transition">+82 10-4571-9827</div>
            </div>
          </a>

           {/* LinkedIn (Placeholder) */}
           <div className="flex items-center gap-3 px-8 py-4 bg-white/5 rounded-full border border-white/5 opacity-50 cursor-not-allowed w-full md:w-auto justify-center">
            <span className="text-2xl">🔗</span>
            <div className="text-left">
              <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">LinkedIn</div>
              <div className="text-gray-500">Coming Soon</div>
            </div>
          </div>
        </div>

        <p className="mt-20 text-gray-700 text-sm">
            © 2025 Soonjae Kang. All rights reserved.
        </p>
      </footer>

    </div>
  );
}