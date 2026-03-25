import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideUp, StaggerContainer, StaggerItem, MotionDiv } from "@/components/ui/FramerMotion";
import { createClient } from "@/utils/supabase/server";

export const metadata = {
  title: "TechStep | مهندس المسيرة المهنية",
  description: "اجسر الفجوة بين النظرية الأكاديمية وإتقان سوق العمل من خلال مسارات تعلم تفاعلية ومصادر مختارة من قبل الخبراء.",
};

const features = [
  {
    icon: "alt_route",
    title: "مسارات تعلم ديناميكية",
    desc: "يقوم محركنا بتحليل اتجاهات الصناعة لتحديث عقد المسار في الوقت الفعلي. لا تكتفِ بتعلم «البرمجة» فحسب - بل تعلم الأنظمة التقنية الحالية.",
    color: "from-[#69daff] to-[#00cffc]",
  },
  {
    icon: "auto_awesome",
    title: "مصادر مختارة بعناية",
    desc: "وداعاً لمتاهات اليوتيوب. نحن نختار أفضل 1% من الوثائق، الفيديوهات، وبيئات الاختبار لكل عقدة في المسار.",
    color: "from-[#a68cff] to-[#7c4dff]",
  },
  {
    icon: "code",
    title: "تحديات تطبيقية",
    desc: "النظرية تلتقي بالواقع. أكمل نقاط التفتيش القائمة على المشاريع والتي تحاكي تذاكر العمل والمهام الفعلية في الشركات.",
    color: "from-[#4ade80] to-[#22c55e]",
  },
  {
    icon: "radar",
    title: "تتبع التقدم",
    desc: "تصور مدى إتقانك. توضح مخططات رادار المهارات نقاط قوتك والمجالات التي تحتاج فيها إلى مزيد من العمق المعماري قبل المقابلات.",
    color: "from-[#fbbf24] to-[#f59e0b]",
  },
];

const testimonials = [
  {
    quote: "لقد كان مسار هندسة السحاب نقطة تحول. فهمت أخيراً كيف تتصل خدمات AWS ببعضها البعض بدلاً من مجرد حفظ الأسماء. حصلت على وظيفتي الأولى كمهندس DevOps مبتدئ خلال 3 أشهر.",
    name: "ماركوس تشن",
    role: "مهندس سحاب مبتدئ @ CloudScale",
    avatar: "م",
    color: "from-[#69daff] to-[#00cffc]",
  },
  {
    quote: "سدّت TechStep الفجوة الهائلة بين شهادتي الجامعية في علوم الحاسب وما كان يتوقعه عملي الأول بالفعل. التحديات القائمة على المشاريع بدت وكأنها تذاكر Jira حقيقية.",
    name: "إيلينا رودريغيز",
    role: "مطورة برمجيات @ FinTech Hub",
    avatar: "إ",
    color: "from-[#a68cff] to-[#7c4dff]",
  },
  {
    quote: "وجود شجرة مرئية واضحة لما أحتاج إلى تعلمه لاحقاً أوقف جحيم البرامج التعليمية الذي كنت عالقاً فيه. نظام الشارات أبقاني متحمساً لإنهاء مسار المطور الشامل.",
    name: "جوردان لي",
    role: "متدرب مطور شامل",
    avatar: "ج",
    color: "from-[#4ade80] to-[#22c55e]",
  },
];

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const role = user?.user_metadata?.role || 'student';
  const dashboardLink = role === 'admin' ? '/admin' : '/student';

  return (
    <div className="min-h-screen bg-[#060e20] text-[#dee5ff]">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-['Space_Grotesk'] text-2xl font-bold gradient-text">TechStep</div>
          <div className="hidden md:flex items-center gap-6">
            {["المسارات", "المصادر", "التحديات", "حولنا"].map((item) => (
              <span key={item} className="text-sm text-[#a3aac4] hover:text-[#dee5ff] cursor-pointer transition-colors font-['Inter']">
                {item}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link href={dashboardLink}>
                <Button className="text-sm px-4 py-2 flex items-center gap-2">
                  لوحة التحكم
                  <span className="material-icons-round text-sm">dashboard</span>
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="secondary" className="text-sm px-4 py-2">تسجيل الدخول</Button>
                </Link>
                <Link href="/signup">
                  <Button className="text-sm px-4 py-2">ابدأ مجاناً</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-[#69daff]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-40 left-1/4 w-80 h-80 bg-[#7c4dff]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <SlideUp>
              <div className="chip inline-flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#69daff] animate-pulse"></span>
                منصة تعليمية تقنية متكاملة
              </div>
              <h1 className="font-['Space_Grotesk'] text-5xl lg:text-6xl font-bold leading-tight text-[#dee5ff] mb-6">
                مسيرتك المهنية في التقنية
                <span className="gradient-text block mt-2">تبدأ من هنا</span>
              </h1>
              <p className="text-lg text-[#a3aac4] font-['Inter'] leading-relaxed mb-10 max-w-lg">
                اجسر الفجوة بين النظرية الأكاديمية وإتقان سوق العمل من خلال مسارات تعلم تفاعلية ومصادر مختارة من قبل الخبراء.
              </p>
              <div className="flex items-center gap-4 flex-wrap">
                <Link href="/student">
                  <Button className="text-base px-8 py-3 flex items-center gap-2">
                    ابدأ رحلتك الآن
                    <span className="material-icons-round">arrow_back</span>
                  </Button>
                </Link>
                <Button variant="secondary" className="text-base px-8 py-3 flex items-center gap-2">
                  <span className="material-icons-round">play_circle</span>
                  شاهد كيف تعمل
                </Button>
              </div>
              {/* Social proof */}
              <div className="flex items-center gap-6 mt-10 pt-8 border-t border-[#40485d]/20">
                <div>
                  <div className="font-['Space_Grotesk'] text-2xl font-bold gradient-text">15,000+</div>
                  <div className="text-xs text-[#a3aac4] font-['Manrope']">طالب نشط</div>
                </div>
                <div className="w-px h-10 bg-[#40485d]/40"></div>
                <div>
                  <div className="font-['Space_Grotesk'] text-2xl font-bold text-[#a68cff]">8</div>
                  <div className="text-xs text-[#a3aac4] font-['Manrope']">مسارات متخصصة</div>
                </div>
                <div className="w-px h-10 bg-[#40485d]/40"></div>
                <div>
                  <div className="font-['Space_Grotesk'] text-2xl font-bold text-[#4ade80]">92%</div>
                  <div className="text-xs text-[#a3aac4] font-['Manrope']">معدل التوظيف</div>
                </div>
              </div>
            </SlideUp>

            {/* Roadmap Visualization (decorative) */}
            <FadeIn delay={0.2}>
              <div className="relative">
                <div className="relative bg-[#0f1930] rounded-3xl p-8 shadow-[0_0_60px_rgba(105,218,255,0.08)]">
                  {/* Roadmap nodes visual */}
                  <div className="space-y-4">
                    {[
                      { label: "إتقان الواجهات الأمامية", subtitle: "عقدة 01: الهندسة الأساسية", status: "completed" },
                      { label: "منطق الواجهات الخلفية", subtitle: "عقدة 02: الأنظمة القابلة للتوسع", status: "active" },
                      { label: "هندسة قواعد البيانات", subtitle: "عقدة 03: الاستمرارية والأداء", status: "locked" },
                      { label: "نشر السحابة والـ DevOps", subtitle: "عقدة 04: البنية التحتية", status: "locked" },
                    ].map((node, i) => (
                      <div key={i} className="flex items-center gap-4">
                        {/* Connector line (for all except first) */}
                        <div className="flex flex-col items-center">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-['Space_Grotesk'] font-bold transition-all ${
                            node.status === "completed"
                              ? "bg-gradient-to-br from-[#69daff] to-[#00cffc] text-[#004a5d] shadow-[0_0_16px_rgba(105,218,255,0.4)]"
                              : node.status === "active"
                              ? "bg-[#141f38] border-2 border-[#69daff] text-[#69daff] shadow-[0_0_12px_rgba(105,218,255,0.3)]"
                              : "bg-[#091328] border border-[#40485d]/40 text-[#6d758c]"
                          }`}>
                            {node.status === "completed" ? (
                              <span className="material-icons-round text-xl">check</span>
                            ) : node.status === "active" ? (
                              <span className="material-icons-round text-xl">play_arrow</span>
                            ) : (
                              <span className="material-icons-round text-xl">lock</span>
                            )}
                          </div>
                          {i < 3 && (
                            <div className={`w-0.5 h-4 mt-1 ${node.status === "completed" ? "bg-[#69daff]/50" : "bg-[#40485d]/30"}`}></div>
                          )}
                        </div>
                        <div className={`flex-1 p-3 rounded-xl ${node.status === "active" ? "bg-[#141f38]" : ""}`}>
                          <div className={`text-sm font-['Inter'] font-semibold ${node.status === "locked" ? "text-[#6d758c]" : "text-[#dee5ff]"}`}>{node.label}</div>
                          <div className="text-xs text-[#a3aac4] font-['Manrope'] mt-0.5">{node.subtitle}</div>
                        </div>
                        {node.status === "active" && (
                          <span className="chip text-[#69daff] bg-[#69daff]/10 text-xs flex-shrink-0">جارٍ الآن</span>
                        )}
                      </div>
                    ))}
                  </div>
                  {/* XP bar at bottom */}
                  <div className="mt-6 pt-5 border-t border-[#40485d]/20">
                    <div className="flex justify-between text-xs mb-2 font-['Manrope']">
                      <span className="text-[#a3aac4]">مستوى الخبرة</span>
                      <span className="text-[#69daff]">1,850 / 3,000 XP</span>
                    </div>
                    <div className="progress-track h-2">
                      <div className="progress-bar h-2" style={{ width: "62%" }}></div>
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <MotionDiv 
                  initial={{ scale: 0, rotate: -20 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", damping: 12, delay: 0.5 }}
                  className="absolute -top-4 -left-4 bg-[#192540] border border-[#40485d]/30 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] flex items-center justify-center">
                    <span className="material-icons-round text-white text-lg">military_tech</span>
                  </div>
                  <div>
                    <div className="text-sm font-['Space_Grotesk'] font-bold text-[#dee5ff]">وسام جديد!</div>
                    <div className="text-xs text-[#a3aac4] font-['Manrope']">محارب الواجهات</div>
                  </div>
                </MotionDiv>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-[#091328]">
        <div className="max-w-7xl mx-auto">
          <SlideUp className="text-center mb-16">
            <div className="chip inline-block mb-4">لماذا TechStep؟</div>
            <h2 className="font-['Space_Grotesk'] text-4xl font-bold text-[#dee5ff] mb-4">صُممت من أجل الإنجاز</h2>
            <p className="text-[#a3aac4] font-['Inter'] max-w-xl mx-auto">
              التعليم التقليدي ثابت. منصتنا حركية، تتطور مع سوق التقنية لضمان تعلمك لما يهم حقاً.
            </p>
          </SlideUp>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <StaggerItem key={feature.title} className="group bg-[#0f1930] rounded-2xl p-6 hover:bg-[#141f38] transition-all hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(105,218,255,0.08)]">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5`}>
                  <span className="material-icons-round text-2xl text-white">{feature.icon}</span>
                </div>
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-3">{feature.title}</h3>
                <p className="text-sm text-[#a3aac4] font-['Inter'] leading-relaxed">{feature.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 px-6 border-y border-[#40485d]/20">
        <div className="max-w-5xl mx-auto">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "15,000+", label: "طالب مسجّل", icon: "group" },
              { value: "8", label: "مسار متخصص", icon: "route" },
              { value: "500+", label: "تحدي برمجي", icon: "code" },
              { value: "92%", label: "معدل التوظيف", icon: "work" },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="font-['Space_Grotesk'] text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-[#a3aac4] font-['Manrope']">{stat.label}</div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SlideUp className="text-center mb-16">
            <div className="chip inline-block mb-4">شهادات الطلاب</div>
            <h2 className="font-['Space_Grotesk'] text-4xl font-bold text-[#dee5ff] mb-4">قصص نجاح الطلاب</h2>
            <p className="text-[#a3aac4] font-['Inter']">من النظرية في الفصل الدراسي إلى واقع وادي السيليكون.</p>
          </SlideUp>
          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <StaggerItem key={i} className="bg-[#0f1930] rounded-2xl p-6 flex flex-col">
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <span key={s} className="material-icons-round text-sm text-[#fbbf24]">star</span>
                  ))}
                </div>
                <p className="text-sm text-[#a3aac4] font-['Inter'] leading-relaxed flex-1 mb-6">
                  &quot;{t.quote}&quot;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#40485d]/20">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                    <span className="font-['Space_Grotesk'] font-bold text-white">{t.avatar}</span>
                  </div>
                  <div>
                    <div className="text-sm font-['Inter'] font-semibold text-[#dee5ff]">{t.name}</div>
                    <div className="text-xs text-[#a3aac4] font-['Manrope']">{t.role}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-[#091328]">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <MotionDiv 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#69daff] to-[#00cffc] flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(105,218,255,0.3)]"
          >
            <span className="material-icons-round text-4xl text-[#004a5d]">rocket_launch</span>
          </MotionDiv>
          <h2 className="font-['Space_Grotesk'] text-4xl font-bold text-[#dee5ff] mb-4">
            هل أنت مستعد لبناء مخططك المهني؟
          </h2>
          <p className="text-lg text-[#a3aac4] font-['Inter'] mb-10 max-w-xl mx-auto leading-relaxed">
            انضم إلى أكثر من 15,000 طالب يتنقلون بالفعل في عالم التقنية المعقد بوضوح وهدف.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap mb-8">
            <Link href="/student">
              <Button className="text-base px-10 py-3 flex items-center gap-2">
                ابدأ رحلتك الآن مجاناً
                <span className="material-icons-round">arrow_back</span>
              </Button>
            </Link>
            <Button variant="secondary" className="text-base px-10 py-3">اعرف المزيد</Button>
          </div>
          <p className="text-xs text-[#6d758c] font-['Manrope']">
            بناء الجسر بين التعليم والتنفيذ للجيل القادم من المهندسين.
          </p>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#40485d]/20 py-12 px-6 bg-[#060e20]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="font-['Space_Grotesk'] text-xl font-bold gradient-text mb-4">TechStep</div>
              <p className="text-sm text-[#a3aac4] font-['Inter'] leading-relaxed">
                منصة تعليمية تقنية متكاملة تربط الطلاب بمسارات الصناعة الحقيقية.
              </p>
              <div className="flex items-center gap-3 mt-4">
                {[{ icon: "hub", href: "#" }, { icon: "chat", href: "#" }, { icon: "alternate_email", href: "#" }].map((s) => (
                  <a key={s.icon} href={s.href} className="w-9 h-9 rounded-xl bg-[#141f38] flex items-center justify-center hover:bg-[#192540] transition-colors">
                    <span className="material-icons-round text-lg text-[#a3aac4]">{s.icon}</span>
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "المنتج", links: ["المسارات", "المصادر", "التحديات"] },
              { title: "الشركة", links: ["حولنا", "الوظائف", "الوثائق"] },
              { title: "القانوني", links: ["سياسة الخصوصية", "اتصل بالدعم"] },
            ].map((col) => (
              <div key={col.title}>
                <div className="font-['Space_Grotesk'] font-semibold text-[#dee5ff] mb-4">{col.title}</div>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-[#a3aac4] hover:text-[#69daff] font-['Inter'] transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#40485d]/20 pt-6 flex items-center justify-between">
            <p className="text-xs text-[#6d758c] font-['Manrope']">© 2026 TechStep. جميع الحقوق محفوظة.</p>
            <Link href="/admin">
              <span className="text-xs text-[#40485d] hover:text-[#6d758c] font-['Manrope'] transition-colors">لوحة الإدارة</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
