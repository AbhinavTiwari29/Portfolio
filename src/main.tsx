import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  HashRouter,
  Link,
  NavLink,
  Routes,
  Route,
  useLocation,
  useParams,
  Navigate,
} from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Download,
  Menu,
  X,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
  SiGraphql,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "./style.css";
import p from "./portfolio.json";
import { Stack } from "./Stack";

const pages = ["Home", "Work", "Stack", "About"];
const logos = [
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiGraphql,
  FaAws,
  SiDocker,
];
const {
  Frontend,
  Backend,
  "Data & messaging": data,
  "Cloud & delivery": cloud,
} = p.stack;
const names = [
  ...Frontend.slice(0, 3),
  Backend[0],
  data[0],
  Backend[3],
  cloud[0],
  cloud[5],
];
function Header() {
  const [open, set] = useState(false);
  return (
    <header>
      <div className="wrap flex items-center justify-between h-21">
        <Link
          to="/"
          onClick={() => set(false)}
          aria-label="Home"
          className="font-extrabold text-3xl tracking-[-.09em]"
        >
          AT<span>.</span>
        </Link>
        <nav className={open ? "open" : ""}>
          {pages.map((name, i) => (
            <NavLink
              key={name}
              onClick={() => set(false)}
              to={i ? "/" + name.toLowerCase() : "/"}
            >
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link className="btn small" to="/contact" onClick={() => set(false)}>
            Let's talk <ArrowUpRight />
          </Link>
          <button
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="md:hidden"
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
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
            <span>.</span>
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
        {logos.map((Icon, i) => (
          <div key={i}>
            <Icon />
            {names[i]}
          </div>
        ))}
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
function Work({ preview = false }) {
  const Heading = preview ? "h2" : "h1";
  return (
    <section className="wrap page">
      <div className="mono">Case studies</div>
      <Heading>
        Selected work<span>.</span>
      </Heading>
      {p.work.map((w, i) => (
        <motion.div
          key={w.id}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link className="row group" to={"/work/" + w.id}>
            <div className="mono">0{i + 1}</div>
            <div className="flex-1">
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <Tags items={w.tools} />
            </div>
            <ArrowUpRight
              className="group-hover:text-lime-300 transition"
              size={30}
            />
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
function Study() {
  const { id } = useParams();
  const w = p.work.find((x) => x.id === id);
  if (!w) return <Navigate to="/work" replace />;
  return (
    <section className="wrap page">
      <Link className="mono flex gap-2 mb-8" to="/work">
        <ArrowLeft size={16} />
        All work
      </Link>
      <h1>
        {w.title}
        <span>.</span>
      </h1>
      <p>{w.detail}</p>
      <Tags items={w.tools} />
      <h3 className="mt-12">Engineering decisions</h3>
      <p>{w.engineering}</p>
    </section>
  );
}
function Skills() {
  return (
    <section className="wrap page">
      <div className="mono">Technologies</div>
      <h1>
        My stack<span>.</span>
      </h1>
      {Object.entries(p.stack).map(([area, items]) => (
        <div key={area} className="row flex-wrap items-center">
          <h3 className="md:w-1/3">{area}</h3>
          <div className="md:flex-1 pb-5">
            <Tags items={items} />
          </div>
        </div>
      ))}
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
      <p>{p.education}</p>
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
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
