import React from 'react';
import PrintButton from '@/components/PrintButton';

export default function ResumeSection() {
  return (
    <section id="resume" className="py-32 relative" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal max-w-3xl mb-16">
          <div className="section-tag mb-6">
            <span>04 — Curriculum Vitae</span>
          </div>
          <h2 className="font-serif text-5xl lg:text-6xl font-light leading-[1.05]">
            A stylized <em style={{ color: 'var(--accent)' }}>résumé</em>, in full.
          </h2>
          <p className="mt-6 text-lg" style={{ color: 'var(--fg-dim)' }}>
            Thirteen years across maritime engineering, EHS leadership, and corporate strategy — distilled into the roles, results, and credentials that matter.
          </p>
        </div>

        <div className="resume-doc rounded-3xl overflow-hidden">
          {/* Document header */}
          <div className="p-8 lg:p-14 border-b" style={{ borderColor: 'var(--line)' }}>
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <div className="text-[10px] uppercase tracking-widest mb-4" style={{ color: 'var(--accent)' }}>
                  Curriculum Vitae
                </div>
                <h3 className="font-serif text-5xl lg:text-7xl font-light leading-none mb-4">Tanvir Anjum</h3>
                <div className="font-serif text-xl italic mb-6" style={{ color: 'var(--fg-dim)' }}>
                  Senior Executive Director · Walton Hi-Tech Industries PLC.
                </div>
                <p className="text-base max-w-2xl leading-relaxed" style={{ color: 'var(--fg-dim)' }}>
                  Strategic leader with 13+ years across maritime engineering, EHS management, and corporate strategy. Proven record of scaling enterprise revenue from BDT 100 Cr to 600 Cr, building sustainability frameworks under UN SDGs, and leading 150+ complex projects across multiple geographies.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:pl-10" style={{ borderColor: 'var(--line)' }}>
                <div className="grid grid-cols-1 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <i className="fas fa-location-dot mt-1 w-4" style={{ color: 'var(--accent)' }}></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Location
                      </div>
                      <div>Bashundhara R/A, Dhaka, Bangladesh</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="fas fa-phone mt-1 w-4" style={{ color: 'var(--accent)' }}></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Mobile
                      </div>
                      <div>+880 1316 449437</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="fas fa-envelope mt-1 w-4" style={{ color: 'var(--accent)' }}></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Email
                      </div>
                      <div>tanviranjum071423@yahoo.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="fas fa-cake-candles mt-1 w-4" style={{ color: 'var(--accent)' }}></i>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Date of Birth
                      </div>
                      <div>March 09, 1990</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-10 border-t" style={{ borderColor: 'var(--line)' }}>
              <div>
                <div className="stat-num font-serif text-4xl lg:text-5xl" style={{ color: 'var(--accent)' }} data-count="13" data-suffix="+">
                  0
                </div>
                <div className="text-[10px] uppercase tracking-wider mt-2" style={{ color: 'var(--muted)' }}>
                  Years of Experience
                </div>
              </div>
              <div>
                <div className="stat-num font-serif text-4xl lg:text-5xl" style={{ color: 'var(--accent)' }} data-count="600" data-suffix="+">
                  0
                </div>
                <div className="text-[10px] uppercase tracking-wider mt-2" style={{ color: 'var(--muted)' }}>
                  Cr BDT Revenue Scaled
                </div>
              </div>
              <div>
                <div className="stat-num font-serif text-4xl lg:text-5xl" style={{ color: 'var(--accent)' }} data-count="150" data-suffix="+">
                  0
                </div>
                <div className="text-[10px] uppercase tracking-wider mt-2" style={{ color: 'var(--muted)' }}>
                  Projects Delivered
                </div>
              </div>
              <div>
                <div className="stat-num font-serif text-4xl lg:text-5xl" style={{ color: 'var(--accent)' }} data-count="4" data-suffix="">
                  0
                </div>
                <div className="text-[10px] uppercase tracking-wider mt-2" style={{ color: 'var(--muted)' }}>
                  Countries Worked In
                </div>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="p-8 lg:p-14 border-b" style={{ borderColor: 'var(--line)' }}>
            <div className="flex items-center gap-4 mb-12">
              <span className="font-serif text-3xl italic" style={{ color: 'var(--accent)' }}>
                I.
              </span>
              <h3 className="font-serif text-3xl lg:text-4xl font-light">Professional Experience</h3>
            </div>

            {/* Walton */}
            <div className="mb-16">
              <div className="grid lg:grid-cols-12 gap-8 mb-8">
                <div className="lg:col-span-4">
                  <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                    October 2020 — Present
                  </div>
                  <h4 className="font-serif text-2xl font-medium">Walton Hi-Tech Industries PLC.</h4>
                  <div className="text-sm mt-1" style={{ color: 'var(--fg-dim)' }}>
                    Dhaka, Bangladesh
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="font-serif text-3xl font-light mb-3">Senior Executive Director</div>
                  <p className="text-sm mb-8" style={{ color: 'var(--fg-dim)' }}>
                    Serving as the strategic bridge between the Managing Director and operating units — driving enterprise planning, performance management, and revenue growth across one of Bangladesh&apos;s largest manufacturing conglomerates.
                  </p>

                  <div
                    className="role-card mb-5 p-6 rounded-xl"
                    style={{ background: 'rgba(212, 145, 47, 0.05)', borderLeft: '2px solid var(--accent)' }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <div className="font-serif text-lg font-medium">Business Coordinator — Honorable Managing Director</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Oct 2023 — Present
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm" style={{ color: 'var(--fg-dim)' }}>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Serve as strategic liaison between MD and business units, aligning corporate objectives with execution plans.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Drive enterprise-wide business planning, performance management, and strategic initiatives for sustainable growth.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Lead formulation and monitoring of annual, quarterly, monthly KPIs and performance frameworks.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Oversee sales, collection, and market expansion strategies with timely corrective actions.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Coordinate cross-functional initiatives across sales, finance, operations, and marketing for seamless execution.
                      </li>
                    </ul>
                  </div>

                  <div
                    className="role-card mb-5 p-6 rounded-xl"
                    style={{ background: 'rgba(232, 223, 202, 0.02)', borderLeft: '2px solid var(--line-strong)' }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <div className="font-serif text-lg font-medium">Business Coordinator — Director, Corporate Sales & Development</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Dec 2021 — Sep 2023
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm" style={{ color: 'var(--fg-dim)' }}>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Partnered in executing growth strategies that scaled business from{' '}
                        <span style={{ color: 'var(--fg)' }}>BDT 100 Crore to over BDT 600 Crore.</span>
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Led annual, quarterly, and monthly sales target setting, market penetration, and new industry development.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Established relationships with key corporate clients, government organisations, and strategic partners.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Directed integrated marketing and business development initiatives within approved budgets.
                      </li>
                    </ul>
                  </div>

                  <div
                    className="role-card p-6 rounded-xl"
                    style={{ background: 'rgba(232, 223, 202, 0.02)', borderLeft: '2px solid var(--line-strong)' }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <div className="font-serif text-lg font-medium">Management Committee Secretary</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                        Oct 2020 — Dec 2021
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm" style={{ color: 'var(--fg-dim)' }}>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Created Walton&apos;s sustainability initiative &quot;{' '}
                        <span style={{ color: 'var(--fg)' }}>Better Bangladesh Tomorrow</span>&quot; under UN SDGs, serving as Project Director.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Established the Environmental Health & Safety (EHS) Department across corporate and manufacturing operations.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Designed and executed Walton Quality Maestros (WQM) program for quality control talent development.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Initiated the Management Trainee Officer (MTO) Program to build a sustainable leadership pipeline.
                      </li>
                      <li className="flex gap-2">
                        <span style={{ color: 'var(--accent)' }}>—</span> Played key role in designing the CEO Excellence Award Program, fostering performance and recognition culture.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="divider mb-16"></div>

            {/* Sembcorp UK */}
            <div className="mb-16">
              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                  <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                    May 2018 — September 2020
                  </div>
                  <h4 className="font-serif text-2xl font-medium">Sembcorp Marine</h4>
                  <div className="text-sm mt-1" style={{ color: 'var(--fg-dim)' }}>
                    United Kingdom
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="font-serif text-3xl font-light mb-3">Senior Project Manager & Team Lead (HSE)</div>
                  <p className="text-sm mb-5" style={{ color: 'var(--fg-dim)' }}>
                    Coordinated and controlled dry dock activities and repairs for 150+ projects. Led daily VSCC meetings, managed cost estimation, and implemented IMO/MARPOL/SOLAS/IACS retrofit systems including BWTS, EGCS, ALS, and stern tube air retrofit systems.
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs mb-5">
                    <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      Dry Dock Operations
                    </span>
                    <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      Retrofit Systems
                    </span>
                    <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      Class Surveys
                    </span>
                    <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      Cost Control
                    </span>
                  </div>
                  <div className="p-5 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                      Selected Projects
                    </div>
                    <div className="text-sm leading-relaxed" style={{ color: 'var(--fg-dim)' }}>
                      SK Proactive · LNG River Niger · Methane Mickey Harper · West Rigel · Gaz Venezia · Seamac Princess · Cap Arnauti · MSC Patricia · Sea Hero · JS Green Sun · Ikan Siakap · APL Florida · Monte Olivia — spanning offshore support vessels, LNG/LPG tankers, oil rigs, bulk carriers, container ships, cruise ships, and DSV conversions.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="divider mb-16"></div>

            {/* Earlier roles grid */}
            <div className="grid lg:grid-cols-2 gap-5">
              <div className="p-6 rounded-xl" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  Oct 2017 — May 2018
                </div>
                <h4 className="font-serif text-xl font-medium">NAVANA LPG</h4>
                <div className="text-sm mb-2" style={{ color: 'var(--fg-dim)' }}>
                  Bangladesh
                </div>
                <div className="font-serif text-lg mb-3">Corporate EHS Manager</div>
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--fg-dim)' }}>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Total EHS management for the LPG business.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Developed EHS Management Plan, Policy, Safe Work Procedure & Risk Assessment policy.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Conducted internal audit for ISO certification.
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  May 2016 — September 2017
                </div>
                <h4 className="font-serif text-xl font-medium">Sembcorp Marine</h4>
                <div className="text-sm mb-2" style={{ color: 'var(--fg-dim)' }}>
                  Singapore
                </div>
                <div className="font-serif text-lg mb-3">Project Manager (HSE)</div>
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--fg-dim)' }}>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Developed first-ever HSE Bridging documents between SCM and Chevron, Shell, LNG fleets.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Led a team of 67 HSE personnel across LNG, Shell & Chevron repair clusters.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Conducted job site safety and environmental audits with corrective action tracking.
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  January 2013 — May 2016
                </div>
                <h4 className="font-serif text-xl font-medium">Jurong Shipyard Pte Ltd.</h4>
                <div className="text-sm mb-2" style={{ color: 'var(--fg-dim)' }}>
                  Singapore
                </div>
                <div className="font-serif text-lg mb-3">Project Manager</div>
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--fg-dim)' }}>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Delivered multiple marine and offshore projects ensuring safety, quality, and cost efficiency.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Acted as key interface between clients, classification societies, and internal teams.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Ensured compliance with international maritime standards across project lifecycle.
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                  October 2011 — December 2012
                </div>
                <h4 className="font-serif text-xl font-medium">TATA Motors Ltd.</h4>
                <div className="text-sm mb-2" style={{ color: 'var(--fg-dim)' }}>
                  Bangladesh
                </div>
                <div className="font-serif text-lg mb-3">Project Engineer</div>
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--fg-dim)' }}>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Coordinated end-to-end engineering for commercial vehicle projects.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Supported project execution planning, technical evaluations, and engineering improvements.
                  </li>
                  <li className="flex gap-2">
                    <span style={{ color: 'var(--accent)' }}>—</span> Monitored milestones and contributed to continuous process optimisation.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="p-8 lg:p-14 border-b" style={{ borderColor: 'var(--line)' }}>
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-4 mb-10">
                  <span className="font-serif text-3xl italic" style={{ color: 'var(--accent)' }}>
                    II.
                  </span>
                  <h3 className="font-serif text-3xl lg:text-4xl font-light">Education</h3>
                </div>
                <div className="space-y-6">
                  <div className="pb-6 border-b" style={{ borderColor: 'var(--line)' }}>
                    <div className="flex items-baseline justify-between mb-1 gap-4">
                      <div className="font-serif text-xl font-medium">MBA</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                        2018
                      </div>
                    </div>
                    <div className="text-sm mb-1" style={{ color: 'var(--fg-dim)' }}>
                      Anglia Ruskin University, United Kingdom
                    </div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>
                      First Class Merit
                    </div>
                  </div>
                  <div className="pb-6 border-b" style={{ borderColor: 'var(--line)' }}>
                    <div className="flex items-baseline justify-between mb-1 gap-4">
                      <div className="font-serif text-xl font-medium">BSc in Mechanical Engineering</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                        2011
                      </div>
                    </div>
                    <div className="text-sm mb-1" style={{ color: 'var(--fg-dim)' }}>
                      Islamic University of Technology (IUT)
                    </div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>
                      First Class · CGPA 3.48 / 4.00
                    </div>
                  </div>
                  <div className="pb-6 border-b" style={{ borderColor: 'var(--line)' }}>
                    <div className="flex items-baseline justify-between mb-1 gap-4">
                      <div className="font-serif text-xl font-medium">H.S.C.</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                        2004
                      </div>
                    </div>
                    <div className="text-sm mb-1" style={{ color: 'var(--fg-dim)' }}>
                      N.S. Government College, Natore
                    </div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>
                      GPA 5.00 / 5.00
                    </div>
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between mb-1 gap-4">
                      <div className="font-serif text-xl font-medium">S.S.C.</div>
                      <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                        2002
                      </div>
                    </div>
                    <div className="text-sm mb-1" style={{ color: 'var(--fg-dim)' }}>
                      Natore Government Boys&apos; High School
                    </div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>
                      GPA 5.00 / 5.00
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:pl-10" style={{ borderColor: 'var(--line)' }}>
                <div className="flex items-center gap-4 mb-10">
                  <span className="font-serif text-3xl italic" style={{ color: 'var(--accent)' }}>
                    III.
                  </span>
                  <h3 className="font-serif text-3xl lg:text-4xl font-light">Certifications</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-certificate mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">ISO Internal Auditor</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          Sembcorp Marine
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-fire mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Hot Work Assessor</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          NTUC Learning Hub, Singapore
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-building mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Confined Space Assessor</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          NTUC Learning Hub, Singapore
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-arrows-up-down mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Work at Height Assessor & Supervisor</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          NTUC Learning Hub, Singapore
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-hard-hat mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Shipyard Safety Supervisor</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          ASMI, Singapore
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-heart-pulse mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">First Aider</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          Singapore AC & CS Pte Ltd
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-chart-line mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Risk Management Analyst</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          SCM, Singapore
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-truck-fast mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Certified Supply Chain Manager (CSCM)</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          ISCEA
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-shield-halved mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">OH&S Management Systems</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          TÜV SÜD · IN/13993/144286
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: 'rgba(232, 223, 202, 0.02)', border: '1px solid var(--line)' }}>
                    <div className="flex items-start gap-3">
                      <i className="fas fa-leaf mt-1" style={{ color: 'var(--accent)' }}></i>
                      <div>
                        <div className="text-sm font-medium">Environmental Management ISO 14001:2015</div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          TÜV SÜD · IN/16344/173996
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-5 rounded-lg" style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent)' }}>
                  <div className="flex items-start gap-3">
                    <i className="fas fa-graduation-cap mt-1" style={{ color: 'var(--accent)' }}></i>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                        Executive Training
                      </div>
                      <div className="text-xs mt-1" style={{ color: 'var(--fg-dim)' }}>
                        Six Sigma Fundamentals · Leadership Development Program for Individual Contributors — Singapore Management University (SMU)
                      </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Download bar */}
          <div className="p-8 lg:p-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm" style={{ color: 'var(--fg-dim)' }}>
              <i className="fas fa-circle-info mr-2" style={{ color: 'var(--accent)' }}></i>
              Full CV available in printable format — last updated June 10.
            </div>
            <PrintButton />
          </div>
        </div>
      </div>
    </section>
  );
}
