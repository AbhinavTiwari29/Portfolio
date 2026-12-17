import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Routes,
  Route,
  useLocation,
  useParams,
  Navigate,
} from "react-router-dom";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  ShoppingCart,
  Factory,
  Activity,
  Ticket,
  Fingerprint,
  Search,
  CreditCard,
  Truck,
  FilePenLine,
  BookOpen,
  ClipboardCheck,
  UserRound,
  ShieldCheck,
  QrCode,
  Download,
  Copy,
  Check,
  MapPin,
  GraduationCap,
  PanelsTopLeft,
  Server,
  Database,
  Cloud,
  Wrench,
  CodeXml,
  Network,
  Workflow,
  Boxes,
  HardDrive,
  KeyRound,
  GitPullRequest,
  ScrollText,
  Repeat2,
  Terminal,
  Cable,
  DatabaseZap,
  Table2,
} from "lucide-react";
import {
  SiTypescript,
  SiJavascript,
  SiRedux,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiExpress,
  SiGraphql,
  SiApollographql,
  SiCplusplus,
  SiMysql,
  SiRedis,
  SiApachekafka,
  SiGooglecloud,
  SiNginx,
  SiJest,
  SiJunit5,
  SiElastic,
  SiGit,
  SiGithub,
  SiClaude,
  SiReact,
  SiNextdotjs,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
  SiNestjs,
} from "react-icons/si";
import { BsOpenai } from "react-icons/bs";
import { FaAws, FaJava } from "react-icons/fa";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "./style.css";
import p from "./portfolio.json";
import { Stack } from "./Stack";

const pages = ["Home", "Work", "Stack", "About"];
const logos: Record<string, typeof SiReact> = {
  Claude: SiClaude,
  ChatGPT: BsOpenai,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  Java: FaJava,
  React: SiReact,
  "Next.js": SiNextdotjs,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  AWS: FaAws,
  Docker: SiDocker,
};
function Header() {
  return (
    <header>
      <div className="wrap flex items-center justify-between h-21">
        <Link
          to="/"
          aria-label="Home"
          className="font-extrabold text-3xl tracking-[-.09em]"
        >
          AT<span>.</span>
        </Link>
        <nav aria-label="Main">
          {pages.map((name, i) => (
            <NavLink
              key={name}
              to={i ? "/" + name.toLowerCase() : "/"}
            >
              {name}
            </NavLink>
          ))}
        </nav>
        <Link className="btn small" to="/contact">
          Let's talk <ArrowUpRight />
        </Link>
      </div>
    </header>
  );
}
function Home() {
  return (
    <>
      <section className="wrap hero grid md:grid-cols-2 items-center">
        <div className="relative z-10">
          <div className="mono flex gap-3 items-center">
            <i />
            {p.availability}
          </div>
          <h1 className="name">
            {p.name.split(" ")[0]}
            <br />
            {p.name.split(" ")[1]}
          </h1>
          <h2 className="font-semibold text-[clamp(18px,2vw,30px)] tracking-tight">
            {p.role}
          </h2>
          <p className="mt-4 max-w-[480px]">{p.intro}</p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Link className="btn primary" to="/work">
              View work <ArrowRight />
            </Link>
            <a className="btn" href={p.resume} download>
              Résumé <Download />
            </a>
          </div>
        </div>
        <Stack />
      </section>
      <Link to="/stack" className="wrap logos">
        {p.featuredStack.map((name) => {
          const Icon = logos[name];
          return (
            <div key={name}>
              {Icon && <Icon aria-hidden="true" />}
              {name}
            </div>
          );
        })}
      </Link>
      <Work preview />
    </>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-5">
      {items.map((item) => (
        <span key={item} className="tag">
          {item}
        </span>
      ))}
    </div>
  );
}
type Project = (typeof p.work)[number];
const flowIcons: Record<string, typeof ShoppingBag[]> = {
  commerce: [ShoppingBag, ShoppingCart, Truck],
  "lg-defect-shield": [Factory, Activity, ClipboardCheck],
  ucic: [FilePenLine, Fingerprint, Search],
  mpvm: [UserRound, CreditCard, Ticket],
  vaidik: [FilePenLine, ClipboardCheck, BookOpen],
  upsc: [UserRound, ShieldCheck, QrCode],
};

function ProjectFlow({ project }: { project: Project }) {
  return (
    <ol className="project-flow" aria-label="Project workflow">
      {flowIcons[project.id].map((Icon, index) => (
        <li key={project.flow[index]}>
          <Icon aria-hidden="true" />
          {project.flow[index]}
        </li>
      ))}
    </ol>
  );
}

function Work({ preview = false }) {
  const Heading = preview ? "h2" : "h1";
  return (
    <section className="wrap page">
      <div className="mono">Case studies</div>
      <Heading>Selected work<span>.</span></Heading>
      <div className="project-grid">
        {p.work.map((w) => (
          <Link key={w.id} className="project-card" data-project={w.id} to={"/work/" + w.id}>
            <ProjectFlow project={w} />
            <div className="project-body">
              <div className="mono">{w.domain}</div>
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <Tags items={w.tools.slice(0, w.featuredToolCount ?? 4)} />
              <div className="project-action">Read case study <ArrowUpRight size={19} /></div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
function Study() {
  const { id } = useParams();
  const w = p.work.find((x) => x.id === id);
  if (!w) return <Navigate to="/work" replace />;
  return (
    <section className="wrap page study" data-project={w.id}>
      <Link className="mono inline-flex gap-2 mb-10" to="/work">
        <ArrowLeft size={16} /> All work
      </Link>
      <div className="study-layout">
        <div>
          <div className="mono">{w.company ? w.company + " · " + w.period : w.domain}</div>
          <h1>{w.title}<span>.</span></h1>
          <p>{w.summary}</p>
          {w.website && (
            <a className="btn mt-6" href={w.website} target="_blank" rel="noopener noreferrer">
              Visit {w.title} <ArrowUpRight />
            </a>
          )}
          <div className="study-result">
            <div className="mono mb-2">{w.goal ? "Project goal · In development" : "Outcome"}</div>
            <p>{w.goal ?? w.result}</p>
          </div>
          {w.decisions.map(([title, body]) => (
            <section key={title} className="mt-10">
              <h3>{title}</h3>
              <p>{body}</p>
            </section>
          ))}
        </div>
        <aside>
          <ProjectFlow project={w} />
          <div className="p-6">
            <div className="mono">Technology stack</div>
            <Tags items={w.tools} />
          </div>
        </aside>
      </div>
    </section>
  );
}
const categoryIcons: Record<string, typeof CodeXml> = {
  Frontend: PanelsTopLeft,
  Backend: Server,
  "Data & messaging": Database,
  "Cloud & delivery": Cloud,
  "Quality & tools": Wrench,
};

const skillIcons: Record<string, typeof SiReact | typeof CodeXml> = {
  ...logos,
  TypeScript: SiTypescript,
  "JavaScript (ES6+)": SiJavascript,
  "Redux Toolkit": SiRedux,
  "Context API": Network,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "Tailwind CSS": SiTailwindcss,
  "Express.js": SiExpress,
  REST: Cable,
  GraphQL: SiGraphql,
  "Apollo Server": SiApollographql,
  Microservices: Boxes,
  "C++": SiCplusplus,
  MySQL: SiMysql,
  SQL: Table2,
  Redis: SiRedis,
  Kafka: SiApachekafka,
  MSSQL: Database,
  Oracle: DatabaseZap,
  DMS: Workflow,
  S3: HardDrive,
  "Secrets Manager": KeyRound,
  GCP: SiGooglecloud,
  NGINX: SiNginx,
  "CI/CD": Repeat2,
  Jest: SiJest,
  JUnit: SiJunit5,
  "Elastic APM": SiElastic,
  Git: SiGit,
  GitHub: SiGithub,
  Agile: Workflow,
  "Code reviews": GitPullRequest,
  Logging: ScrollText,
  "Claude Code": SiClaude,
  Codex: Terminal,
};
function Skills() {
  const reduced = useReducedMotion();
  return (
    <section className="wrap page stack-page">
      <motion.div
        className="stack-intro"
        initial={reduced ? false : { x: -48 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="mono flex items-center gap-3">
          <span className="w-9 h-px bg-current" />
          Technologies
        </div>
        <h1>
          My stack<span>.</span>
        </h1>
      </motion.div>
      {Object.entries(p.stack).map(([area, items], index) => {
        const Icon = categoryIcons[area] ?? CodeXml;
        return (
          <motion.div
            key={area}
            className="skill-row"
            initial={
              reduced ? false : { opacity: 0, x: index % 2 ? "14%" : "-14%" }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: reduced ? 0 : 0.7,
              delay: reduced ? 0 : index === 0 ? 0.08 : index === 1 ? 0.18 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div>
              <div className="mono flex items-center gap-3">
                <Icon aria-hidden="true" size={22} strokeWidth={1.6} />
                <span className="w-8 h-px bg-current opacity-40" />
                {String(index + 1).padStart(2, "0")}
              </div>
              <h2>{area}</h2>
              <p>
                {p.stackDescriptions[area as keyof typeof p.stackDescriptions]}
              </p>
            </div>
            <ul>
              {items.map((item) => {
                const Logo = skillIcons[item] ?? CodeXml;
                return (
                  <li key={item}>
                    <Logo aria-hidden="true" size={21} />
                    {item}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        );
      })}
    </section>
  );
}
function About() {
  return (
    <section className="wrap page">
      <div className="mono">{p.location}</div>
      <h1>
        About me<span>.</span>
      </h1>
      <p className="mb-8">{p.bio}</p>
      <a className="btn mb-14" href={p.resume} download>
        Résumé <Download />
      </a>
      {p.history.map(([date, company, role, description]) => (
        <div className="row flex-col md:flex-row" key={company}>
          <div className="mono md:w-60">{date}</div>
          <div>
            <h3>{company}</h3>
            {role}
            <p>{description}</p>
          </div>
        </div>
      ))}
      <section
        aria-labelledby="education"
        className="mt-6 border-t border-white/15 pt-10"
      >
        <h2 id="education" className="flex items-center gap-3">
          <GraduationCap
            aria-hidden="true"
            className="text-lime-300"
            size={32}
          />
          Education
        </h2>
        <ol className="grid gap-4 lg:grid-cols-3">
          {p.education.map(({ qualification, institution, years }) => (
            <li
              key={qualification}
              className="rounded-2xl border border-white/10 bg-white/[.025] p-6 transition-colors hover:border-lime-300/40"
            >
              <div className="mono">{years}</div>
              <h3 className="mt-4">{qualification}</h3>
              <p>{institution}</p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
function Contact() {
  const [status, set] = useState("");
  return (
    <section className="wrap page grid md:grid-cols-2 gap-12">
      <div>
        <div className="mono">{p.availability}</div>
        <h1>
          Let's talk<span>.</span>
        </h1>
        <p>{p.contact}</p>
        <div className="flex gap-3 items-center my-6">
          <a href={"mailto:" + p.email}>{p.email}</a>
          <button
            aria-label="Copy email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(p.email);
                set("Copied");
              } catch {
                set("Select the address above to copy it manually.");
              }
            }}
          >
            {status === "Copied" ? <Check /> : <Copy size={18} />}
          </button>
        </div>
        <div className="flex gap-2">
          <MapPin />
          {p.location}
        </div>
        <p aria-live="polite">{status}</p>
      </div>
      <form
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          const f = new FormData(event.currentTarget);
          location.href =
            "mailto:" +
            p.email +
            "?subject=" +
            encodeURIComponent("Project inquiry: " + f.get("service")) +
            "&body=" +
            encodeURIComponent(
              f.get("message") + "\n\n" + f.get("name") + "\n" + f.get("email"),
            );
          set(
            "Send the draft in your email app. If it didn’t open, email me directly at " +
              p.email,
          );
        }}
      >
        <label>
          Your name
          <input required autoComplete="name" name="name" pattern=".*\S.*" />
        </label>
        <label>
          Email address
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Project type
          <select name="service">
            {p.services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Project details
          <textarea
            required
            name="message"
            rows={4}
            placeholder="What would you like to build?"
          />
        </label>
        <button className="btn primary">
          Open email draft <ArrowUpRight />
        </button>
      </form>
    </section>
  );
}
function App() {
  const location = useLocation();
  useEffect(() => {
    document.title =
      (location.pathname.split("/").pop() || p.role) + " | " + p.name;
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:id" element={<Study />} />
            <Route path="/stack" element={<Skills />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <footer className="wrap flex flex-wrap justify-between gap-5 py-10 border-t border-white/15">
        <p>
          © {new Date().getFullYear()} {p.name}
        </p>
        <Link className="flex gap-2" to="/contact">
          Start a project <ArrowUpRight />
        </Link>
      </footer>
    </MotionConfig>
  );
}
// Preserve bookmarks from the original hash router.
if (location.pathname === "/" && location.hash.startsWith("#/")) {
  history.replaceState(null, "", location.origin + location.hash.slice(1));
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
