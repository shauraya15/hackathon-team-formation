import { useEffect, useMemo, useState } from "react";
import {
  apiGet,
  apiPost,
  clearSession,
  getAccount,
  getToken,
  setSession
} from "./api.js";
import "../styles/shared.css";
import "../styles/auth.css";
import "../styles/dashboard.css";
import "./app.css";

const SKILLS = ["Frontend", "Backend", "Design", "Data/ML", "DevOps/Cloud"];

function Wordmark({ href = "/" }) {
  return <a className="wordmark" href={href}><span className="mark" />form/factor</a>;
}

function logout() {
  clearSession();
  window.location.assign("/");
}

function useRole(role) {
  const account = getAccount();
  const valid = Boolean(getToken() && account?.role === role);

  useEffect(() => {
    if (!valid) window.location.replace(`/${role}/login`);
  }, [role, valid]);

  return valid ? account : null;
}

function HomePage() {
  return (
    <>
      <header className="site-header">
        <Wordmark />
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#features">About</a>
          <a href="/organizer/login">For organizers</a>
          <a href="/participant/login">For participants</a>
        </nav>
        <a className="button" href="/organizer/login">Open workspace</a>
      </header>
      <main className="home-main">
        <section className="hero">
          <div>
            <p className="eyebrow">Team formation, without the guesswork</p>
            <h1>Better teams.<br /><em>Better work.</em></h1>
            <p className="hero-copy">Turn a room full of individual strengths into balanced teams ready to build something meaningful.</p>
            <div className="hero-actions">
              <a className="button" href="/organizer/login">I'm an organizer</a>
              <a className="button secondary" href="/participant/login">I'm a participant</a>
            </div>
            <div className="hero-notes"><span>API-connected</span><span>Ready to build</span></div>
          </div>
          <div className="formation-preview" aria-label="Preview of a balanced team">
            <div className="preview-top"><span>LIVE FORMATION</span><span>WF26 / 04:12:08</span></div>
            <div className="preview-body">
              <p className="preview-title">Winter Build <strong>2026</strong></p>
              <div className="coverage"><span>SKILL COVERAGE</span><b>94%</b></div>
              <div className="preview-team"><strong>TEAM 04 / BALANCED</strong><div className="skill-line">{["Frontend", "Backend", "Product", "Data / ML"].map(skill => <span key={skill}>{skill}</span>)}</div></div>
            </div>
            <div className="preview-bottom"><span>18 teams formed</span><span>84 participants</span></div>
          </div>
        </section>
        <section className="story-band" aria-label="Product principles">
          <div className="story-grid"><div><b>01</b><span>See who is in the room</span></div><div><b>02</b><span>Let the balance do the work</span></div><div><b>03</b><span>Get building together</span></div></div>
        </section>
        <section className="section" id="how-it-works">
          <p className="section-kicker">A clearer starting line</p>
          <h2 className="section-heading">Less sorting.<br /><em>More making.</em></h2>
          <div className="feature-layout">
            <p className="feature-intro">Good teams are not assembled by whoever speaks first. Give every participant a signal, then find the strongest mix.</p>
            <div className="feature-list">
              <article className="feature"><b>01 / GATHER</b><h3>Bring in the room</h3><p>Create an event and map the skills, interests, and strengths already present.</p></article>
              <article className="feature"><b>02 / READ</b><h3>See the spread</h3><p>Understand the shape of your cohort before you make a single team.</p></article>
              <article className="feature"><b>03 / BALANCE</b><h3>Find the mix</h3><p>Use the existing balancing algorithm to distribute primary skills with care.</p></article>
              <article className="feature"><b>04 / BUILD</b><h3>Reveal the teams</h3><p>Give everyone a clear place to start, with the reasoning visible at a glance.</p></article>
            </div>
          </div>
        </section>
        <section className="section" id="features">
          <p className="section-kicker">Built for the room you have</p>
          <h2 className="section-heading">Simple enough<br />to <em>trust.</em></h2>
          <div className="feature-layout"><p className="feature-intro">A calm workspace for organizers and a clear starting point for participants.</p><div className="feature-list">
            <article className="feature"><b>SKILL COVERAGE</b><h3>Balance you can explain</h3><p>See the skill spread behind every team, not just the final result.</p></article>
            <article className="feature"><b>MULTIPLE EVENTS</b><h3>Every hackathon, one view</h3><p>Keep separate events and participant lists organized through one connected workspace.</p></article>
            <article className="feature"><b>PHASE 02</b><h3>Connected by default</h3><p>Accounts, participants, teams, and analytics are managed through the Express API and MongoDB Atlas.</p></article>
            <article className="feature"><b>SELF-REGISTRATION</b><h3>Make joining feel easy</h3><p>Let participants describe their strengths once and find their place.</p></article>
          </div></div>
        </section>
      </main>
      <footer className="site-footer"><span>form/factor / Phase 02 · React + Express + MongoDB Atlas</span><span>Built by the team · <a href="https://github.com/shauraya15/hackathon-team-formation">GitHub ↗</a></span></footer>
    </>
  );
}

function AuthVisual({ role, signup }) {
  const organizer = role === "organizer";
  return (
    <aside className="auth-visual"><div className="visual-content">
      <span className="visual-label">{signup ? "FORMFACTOR / " : "FORMFACTOR / 0"}{organizer ? (signup ? "ORGANIZE" : "1") : (signup ? "PARTICIPATE" : "2")}</span>
      <h2 className="visual-title">{signup
        ? organizer ? <>Start with the people. <em>End with a team.</em></> : <>Your edge matters. <em>So does the mix.</em></>
        : organizer ? <>The room is full of potential. <em>Make the mix count.</em></> : <>Bring what you know. <em>Build what comes next.</em></>}</h2>
      {!signup && <div className="visual-stat"><strong>{organizer ? "2–4" : "01"}</strong><span>{organizer ? "skills mapped per participant" : "profile, ready for every event"}</span></div>}
    </div></aside>
  );
}

function AuthPage({ role, signup }) {
  const organizer = role === "organizer";
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const password = form.get("password");
    if (signup && password !== form.get("confirmPassword")) {
      setError("Passwords do not match.");
      return;
    }

    const body = signup
      ? {
          role,
          name: form.get("name"),
          email: form.get("email"),
          username: form.get("username"),
          password,
          ...(organizer
            ? { organization: form.get("organization") }
            : { college: form.get("college"), year: form.get("year"), bio: form.get("bio") })
        }
      : { login: form.get("login"), password };

    setPending(true);
    try {
      const result = await apiPost(signup ? "/auth/signup" : "/auth/login", body);
      if (!signup && result.account.role !== role) throw new Error(`This is not a ${role} account.`);
      setSession(result.token, result.account);
      window.location.assign(result.account.role === "organizer" ? "/organizer/dashboard" : "/participant/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPending(false);
    }
  }

  const title = signup
    ? organizer ? <>Set the room up for <em>great work.</em></> : <>Bring your strengths to the <em>room.</em></>
    : organizer ? <>Welcome back to <em>better teams.</em></> : <>Find your place in the <em>mix.</em></>;

  return (
    <main className="auth-shell">
      <section className="auth-panel">
        <Wordmark />
        <p className="auth-kicker">{signup ? `New ${role} account` : `${role} access`}</p>
        <h1 className="auth-title">{title}</h1>
        {!signup && <p className="auth-copy">{organizer ? "Sign in to pick up where your next event begins." : "Sign in to join events, share your strengths, and see where your team takes shape."}</p>}
        <form className="auth-form" onSubmit={submit}>
          {signup ? (
            <>
              <div className="form-row">
                <Field label="Full name" name="name" required />
                <Field label={organizer ? "Organization / college" : "College / university"} name={organizer ? "organization" : "college"} required />
              </div>
              <div className="form-row"><Field label="Email" name="email" type="email" required /><Field label="Username" name="username" required /></div>
              {!organizer && <>
                <div className="form-field"><label htmlFor="year">Year of study</label><select id="year" name="year" required defaultValue=""><option value="" disabled>Choose year</option>{["1st", "2nd", "3rd", "4th"].map(year => <option key={year}>{year}</option>)}</select></div>
                <div className="form-field"><label htmlFor="bio">Short bio <span>(optional)</span></label><textarea id="bio" name="bio" rows="2" /></div>
              </>}
              <div className="form-row"><Field label="Password" name="password" type="password" required minLength={8} /><Field label="Confirm password" name="confirmPassword" type="password" required /></div>
            </>
          ) : (
            <>
              <Field label="Username or email" name="login" placeholder="you@example.com" required />
              <Field label="Password" name="password" type="password" required />
            </>
          )}
          <p className="auth-error" role="alert">{error}</p>
          <button className="auth-submit" type="submit" disabled={pending}>{pending ? "Please wait..." : signup ? `Create ${role} account` : "Continue"}</button>
        </form>
        <p className="auth-switch">
          {signup ? <>Already registered? <a href={`/${role}/login`}>Sign in</a></> : <>
            <a href="#forgot" onClick={event => { event.preventDefault(); setError("Password reset is not enabled. Ask the organizer to help you regain access."); }}>Forgot password?</a>
            {" · "}New here? <a href={`/${role}/signup`}>Create an account</a>
            {!organizer && <> · <a href="/organizer/login">Organizer access</a></>}
          </>}
        </p>
      </section>
      <AuthVisual role={role} signup={signup} />
    </main>
  );
}

function Field({ label, name, type = "text", required = false, ...props }) {
  return <div className="form-field"><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} required={required} {...props} /></div>;
}

function DashboardHeader({ children, links = [], homeHref = "/organizer/dashboard" }) {
  return <header className="dashboard-header"><Wordmark href={homeHref} /><nav className="dashboard-nav">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}{children}<button className="logout" type="button" onClick={logout}>Log out</button></nav></header>;
}

function CreateHackathonPage() {
  const account = useRole("organizer");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  if (!account) return null;

  async function submit(event) {
    event.preventDefault();
    setError("");
    const values = new FormData(event.currentTarget);
    const body = {
      name: values.get("name"),
      description: values.get("description"),
      startDate: values.get("startDate"),
      endDate: values.get("endDate"),
      mode: values.get("mode"),
      venue: values.get("venue"),
      deadline: values.get("deadline"),
      maxParticipants: Number(values.get("maxParticipants")) || undefined
    };
    setPending(true);
    try {
      await apiPost("/hackathons", body);
      window.location.assign("/organizer/dashboard");
    } catch (requestError) {
      setError(requestError.message);
      setPending(false);
    }
  }

  return <main className="auth-shell">
    <section className="auth-panel">
      <Wordmark href="/organizer/dashboard" />
      <p className="auth-kicker">Create a new hackathon</p>
      <h1 className="auth-title">Give the room a <em>starting line.</em></h1>
      <p className="auth-copy">Set the event details now. You can use the formation workspace to reveal teams next.</p>
      <form className="auth-form" onSubmit={submit}>
        <Field label="Hackathon name" name="name" placeholder="Winter Build 2026" required />
        <div className="form-field"><label htmlFor="description">Description</label><textarea id="description" name="description" rows="2" placeholder="What will this room make?" /></div>
        <div className="form-row"><Field label="Start date" name="startDate" type="date" /><Field label="End date" name="endDate" type="date" /></div>
        <div className="form-row"><div className="form-field"><label htmlFor="mode">Mode</label><select id="mode" name="mode"><option>Online</option><option>Offline</option><option>Hybrid</option></select></div><Field label="Venue" name="venue" placeholder="Optional" /></div>
        <div className="form-row"><Field label="Registration deadline" name="deadline" type="date" /><Field label="Maximum participants" name="maxParticipants" type="number" min="1" placeholder="80" /></div>
        <p className="auth-error" role="alert">{error}</p>
        <button className="auth-submit" type="submit" disabled={pending}>{pending ? "Creating..." : "Create hackathon"}</button>
      </form>
    </section>
    <AuthVisual role="organizer" signup />
  </main>;
}

function OrganizerDashboard() {
  const account = useRole("organizer");
  const [events, setEvents] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [participants, setParticipants] = useState([]);
  const [stats, setStats] = useState({ participantCount: 0, teamCount: 0 });
  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [error, setError] = useState("");
  const activeEvent = events.find(event => event._id === activeId);

  useEffect(() => {
    if (!account) return;
    let active = true;
    apiGet(`/hackathons?organizerId=${encodeURIComponent(account.id)}`)
      .then(({ hackathons }) => {
        if (!active) return;
        setEvents(hackathons);
        setActiveId(hackathons[0]?._id || "");
      })
      .catch(requestError => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, [account?.id]);

  useEffect(() => {
    if (!events.length) return;
    let active = true;
    Promise.all(events.map(event => apiGet(`/hackathons/${event._id}/analytics`)))
      .then(results => {
        if (active) setStats({
          participantCount: results.reduce((sum, item) => sum + item.participantCount, 0),
          teamCount: results.reduce((sum, item) => sum + item.teamCount, 0)
        });
      })
      .catch(requestError => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, [events]);

  useEffect(() => {
    if (!activeEvent) {
      setParticipants([]);
      return;
    }
    let active = true;
    apiGet(`/hackathons/${activeEvent._id}/participants`)
      .then(({ participants: rows }) => { if (active) setParticipants(rows); })
      .catch(requestError => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, [activeEvent?._id]);

  const filteredParticipants = useMemo(() => participants.filter(person =>
    person.name.toLowerCase().includes(search.trim().toLowerCase()) && (!skill || person.primarySkill === skill)
  ), [participants, search, skill]);

  if (!account) return null;
  return <>
    <DashboardHeader links={[{ label: "Hackathons", href: "#events" }, { label: "Participants", href: "#participants" }, { label: "Activity", href: "#activity" }]} />
    <main className="dashboard-main">
      <section className="dashboard-intro"><div><p className="kicker">Organizer workspace / 01</p><h1 className="dashboard-title">Welcome back, <em>{account.name}</em>.</h1></div><a className="primary-link" href="/organizer/hackathons/new">New hackathon</a></section>
      <section className="stat-grid" aria-label="Workspace statistics">
        <Stat label="Hackathons created" value={events.length} />
        <Stat label="Participants across events" value={stats.participantCount} />
        <Stat label="Teams generated" value={stats.teamCount} />
      </section>
      <section id="events">
        <div className="workspace-heading"><h2>Your hackathons</h2><p>One calm view of every room you are shaping.</p></div>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <div className="event-layout">
          <div className="event-list">{events.length ? events.map(event =>
            <button type="button" className={`event-row${event._id === activeId ? " active" : ""}`} key={event._id} onClick={() => setActiveId(event._id)}>
              <span><strong>{event.name}</strong><span>{event.participantCount} participants</span></span><span className="event-arrow" aria-hidden="true">↗</span>
            </button>
          ) : <div className="empty-state">No events yet. Create the first one.</div>}</div>
          <div className="event-detail">{activeEvent ? <>
            <p className="kicker">Active event</p><h3>{activeEvent.name}</h3>
            <p>{activeEvent.description || "A new space for people and ideas to meet."}</p>
            <div className="detail-meta"><span>{activeEvent.mode}</span><span>{activeEvent.startDate || "Date to be set"}</span><span>{activeEvent.participantCount} participants</span></div>
            <a className="primary-link" href={`/organizer/formation?hackathon=${activeEvent._id}`}>Open formation workspace</a>
          </> : <div className="empty-state">Select or create a hackathon to get started.</div>}</div>
        </div>
      </section>
      <section className="panel" id="participants">
        <div className="workspace-heading"><h2>Participants</h2><p>{activeEvent ? `${participants.length} participants in ${activeEvent.name}` : "Select an event to inspect its room."}</p></div>
        <div className="participant-tools"><input type="search" placeholder="Search by name" value={search} onChange={event => setSearch(event.target.value)} /><select value={skill} onChange={event => setSkill(event.target.value)}><option value="">All primary skills</option>{SKILLS.map(item => <option key={item}>{item}</option>)}</select></div>
        <div className="participant-table-wrap"><table className="participant-table"><thead><tr><th>Name</th><th>Skills</th><th>Primary skill</th><th>Action</th></tr></thead><tbody>
          {filteredParticipants.length ? filteredParticipants.map(person => <tr key={person._id}><td>{person.name}</td><td>{person.skills.join(", ")}</td><td>{person.primarySkill}</td><td>API-managed</td></tr>) : <tr><td className="participant-empty" colSpan="4">No matching participants.</td></tr>}
        </tbody></table></div>
      </section>
      <section className="panel" id="activity"><p className="kicker">Recent activity</p><h2>Keep an eye on the room.</h2><p>Activity history is not available yet.</p></section>
    </main>
  </>;
}

function Stat({ label, value }) {
  return <div className="stat"><span className="stat-label">{label}</span><p className="stat-value">{value}</p></div>;
}
// Converted the CE1 participant dashboard from vanilla JavaScript to React using state and JSX.

function ParticipantDashboard() {
  const account = useRole("participant");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState({});
  const [teams, setTeams] = useState({});
  const [selectedId, setSelectedId] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [primarySkill, setPrimarySkill] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const selectedEvent = events.find(event => event._id === selectedId);

  useEffect(() => {
    if (!account) return;
    let active = true;
    async function load() {
      try {
        const { hackathons } = await apiGet("/hackathons");
        const joined = await Promise.all(hackathons.map(async event => {
          try {
            const result = await apiGet(`/hackathons/${event._id}/participants/me`);
            return [event._id, result.participant];
          } catch (requestError) {
            if (requestError.status === 404) return null;
            throw requestError;
          }
        }));
        const registrationMap = Object.fromEntries(joined.filter(Boolean));
        const teamEntries = await Promise.all(Object.keys(registrationMap).map(async id => {
          try {
            const result = await apiGet(`/hackathons/${id}/teams`);
            const team = result.result.teams.find(item => item.members.some(member => String(member.accountId) === String(account.id)));
            return [id, team || null];
          } catch (requestError) {
            if (requestError.status === 404) return [id, null];
            throw requestError;
          }
        }));
        if (!active) return;
        setEvents(hackathons);
        setRegistrations(registrationMap);
        setTeams(Object.fromEntries(teamEntries));
        setSelectedId(hackathons[0]?._id || "");
      } catch (requestError) {
        if (active) setError(requestError.message);
      }
    }
    load();
    return () => { active = false; };
  }, [account?.id]);

  function toggleSkill(item) {
    setSelectedSkills(current => current.includes(item) ? current.filter(skill => skill !== item) : [...current, item]);
  }

  async function register(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (selectedSkills.length < 2 || selectedSkills.length > 4 || !selectedSkills.includes(primarySkill)) {
      setError("Choose 2–4 skills and select one of them as primary.");
      return;
    }
    setPending(true);
    try {
      const result = await apiPost(`/hackathons/${selectedId}/participants`, { name: account.name, skills: selectedSkills, primarySkill });
      setRegistrations(current => ({ ...current, [selectedId]: result.participant }));
      setNotice("You are registered for this hackathon.");
      setSelectedSkills([]);
      setPrimarySkill("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPending(false);
    }
  }

  if (!account) return null;
  return <>
    <DashboardHeader homeHref="/participant/dashboard" links={[{ label: "Browse events", href: "#browse" }, { label: "My hackathons", href: "#my-events" }]} />
    <main className="dashboard-main">
      <section className="dashboard-intro"><div><p className="kicker">Participant dashboard / 02</p><h1 className="dashboard-title">Welcome, <em>{account.name}</em>.</h1></div><p className="feature-intro">Your next team starts with the strengths you bring to the room.</p></section>
      <section id="browse">
        <div className="workspace-heading"><h2>Browse hackathons</h2><p>Find a room that needs your point of view.</p></div>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <div className="event-layout">
          <div className="event-list">{events.length ? events.map(event => <button type="button" className={`event-row${event._id === selectedId ? " active" : ""}`} key={event._id} onClick={() => { setSelectedId(event._id); setError(""); setNotice(""); setSelectedSkills([]); setPrimarySkill(""); }}>
            <span><strong>{event.name}</strong><span>{event.mode} · {event.participantCount} joined</span></span><span className="event-arrow" aria-hidden="true">↗</span>
          </button>) : <div className="empty-state">No hackathons are open yet.</div>}</div>
          <div className="event-detail">{selectedEvent ? <>
            <p className="kicker">{registrations[selectedId] ? "Registration complete" : "Open for registration"}</p>
            <h3>{selectedEvent.name}</h3><p>{selectedEvent.description || "Bring your strengths and find a balanced team."}</p>
            <div className="detail-meta"><span>{selectedEvent.startDate || "Date to be set"}</span><span>{selectedEvent.mode}</span><span>{selectedEvent.participantCount} participants</span></div>
            {registrations[selectedId] ? <p className="success-text">You are registered. Your team assignment will appear below when teams are generated.</p> : <form className="join-form" onSubmit={register}>
              <strong>Map your strengths</strong>
              <div className="join-skills">{SKILLS.map(item => <label key={item}><input type="checkbox" checked={selectedSkills.includes(item)} onChange={() => toggleSkill(item)} /> {item}</label>)}</div>
              <select aria-label="Primary skill" required value={primarySkill} onChange={event => setPrimarySkill(event.target.value)}><option value="">Primary skill</option>{SKILLS.map(item => <option key={item}>{item}</option>)}</select>
              {error && <p className="auth-error" role="alert">{error}</p>}
              {notice && <p className="success-text" role="status">{notice}</p>}
              <button className="primary-link" type="submit" disabled={pending}>{pending ? "Joining..." : "Join this hackathon"}</button>
            </form>}
          </> : <><h3>Choose an event.</h3><p>Hackathon details will appear here.</p></>}</div>
        </div>
      </section>
      <section className="panel" id="my-events"><p className="kicker">Your formation status</p><h2>My hackathons</h2>
        {Object.keys(registrations).length ? Object.keys(registrations).map(id => {
          const event = events.find(item => item._id === id);
          const team = teams[id];
          return <div className="joined-item" key={id}><strong>{event?.name || "Hackathon"}</strong><span>{team ? `Team ${team.id} assigned` : "Registered — waiting for teams"}</span>
            {team && <div className="assigned-team"><p className="kicker">{event?.name} / Team {team.id}</p><h3>Your team is ready.</h3><div className="team-member-list">{team.members.map(member => <span key={member._id || member.accountId}>{member.name} · {member.primarySkill}</span>)}</div><p className="team-spread">Skill spread: {Object.entries(team.skillCounts).filter(([, count]) => count).map(([skill, count]) => `${skill} ${count}`).join(" · ")}</p></div>}
          </div>;
        }) : <p>You have not joined an event yet.</p>}
      </section>
    </main>
  </>;
}

function FormationWorkspace() {
  const account = useRole("organizer");
  const hackathonId = new URLSearchParams(window.location.search).get("hackathon");
  const [hackathon, setHackathon] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [result, setResult] = useState(null);
  const [teamCount, setTeamCount] = useState(1);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!account || !hackathonId) return;
    let active = true;
    async function load() {
      try {
        const [{ hackathon: selected }, { participants: rows }] = await Promise.all([
          apiGet(`/hackathons/${hackathonId}`),
          apiGet(`/hackathons/${hackathonId}/participants`)
        ]);
        if (!active) return;
        setHackathon(selected);
        setParticipants(rows);
        setTeamCount(Math.max(1, Math.floor(rows.length / 3)));
        try {
          const saved = await apiGet(`/hackathons/${hackathonId}/teams`);
          if (active) {
            setResult(saved.result);
            setTeamCount(saved.result.requestedTeams);
          }
        } catch (requestError) {
          if (requestError.status !== 404) throw requestError;
        }
      } catch (requestError) {
        if (active) setError(requestError.message);
      }
    }
    load();
    return () => { active = false; };
  }, [account?.id, hackathonId]);

  async function generateTeams() {
    setError("");
    setStatus("");
    setPending(true);
    try {
      const response = await apiPost(`/hackathons/${hackathonId}/teams/generate`, { teamCount: Number(teamCount) });
      setResult(response.result);
      setStatus("Teams saved. Participants can now see their assignments.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPending(false);
    }
  }

  async function copyTeams() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.teams.map(team =>
        `Team ${team.id}: ${team.members.map(member => `${member.name} (${member.primarySkill})`).join(", ")}`
      ).join("\n"));
      setStatus("Team list copied.");
    } catch (requestError) {
      setError(`Unable to copy the team list: ${requestError.message}`);
    }
  }

  function exportTeams() {
    if (!result) return;
    const quote = value => `"${String(value).replaceAll('"', '""')}"`;
    const rows = ["Team,Name,Primary skill", ...result.teams.flatMap(team =>
      team.members.map(member => `${team.id},${quote(member.name)},${quote(member.primarySkill)}`)
    )];
    const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "team-list.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!account) return null;
  return <>
    <header className="dashboard-header"><Wordmark href="/organizer/dashboard" />{hackathon && <p className="formation-header-title">{hackathon.name}</p>}<nav className="dashboard-nav"><a href="/organizer/dashboard">Workspace</a><button className="logout" type="button" onClick={logout}>Log out</button></nav></header>
    <main className="dashboard-main formation-main">
      <div className="formation-toolbar"><a href="/organizer/dashboard">← Back to workspace</a>{hackathon && <span>{participants.length} participants</span>}</div>
      {error && <p className="auth-error" role="alert">{error}</p>}
      {!hackathonId ? <section className="panel"><h2>Choose a hackathon</h2><p>Open the formation workspace from one of your events.</p><a className="primary-link" href="/organizer/dashboard">Go to hackathons</a></section> : hackathon && <>
        <section className="formation-overview"><p className="kicker">Selected hackathon / formation workspace</p><h1>{hackathon.name}</h1><p>{hackathon.description || "No description added for this hackathon."}</p><div className="detail-meta"><span>{hackathon.mode}</span><span>{hackathon.startDate || "Start date not set"}</span><span>{hackathon.endDate || "End date not set"}</span><span>{participants.length} participants</span></div></section>
        <div className="formation-columns">
          <section className="panel"><div className="workspace-heading"><h2>Participants</h2><p>Registered for this hackathon</p></div>
            {participants.length ? <div className="formation-roster">{participants.map(person => <div className="formation-participant" key={person._id}><strong>{person.name}</strong><span>{person.skills.join(", ")}</span><b>{person.primarySkill}</b></div>)}</div> : <p className="empty-state">No participants registered yet.</p>}
          </section>
          <section className="panel"><div className="workspace-heading"><h2>Generate teams</h2><p>Teams should have 2–5 members.</p></div>
            <div className="team-controls"><label htmlFor="team-count">Number of teams</label><input id="team-count" type="number" min="1" value={teamCount} onChange={event => setTeamCount(event.target.value)} /><button type="button" onClick={generateTeams} disabled={pending}>{pending ? "Generating..." : result ? "Regenerate teams" : "Generate teams"}</button></div>
            <p className="success-text" role="status">{status}</p>
            {result ? <><div className="formation-results">{result.teams.map(team => <article className="formation-team-card" key={team.id}>
              <div className="formation-team-heading"><h3>Team {team.id}</h3><span>{team.members.length} members</span></div>
              <ul>{team.members.map((member, index) => <li key={member._id || `${member.accountId}-${index}`}><strong>{member.name}</strong><span>Skills: {member.skills.join(", ")}</span><em>Primary: {member.primarySkill}</em></li>)}</ul>
              <p>Skill distribution: {Object.entries(team.skillCounts).filter(([, count]) => count).map(([skill, count]) => `${skill}: ${count}`).join(" · ")}</p>
            </article>)}</div><div className="result-actions"><button type="button" onClick={copyTeams}>Copy team list</button><button type="button" className="ghost" onClick={exportTeams}>Export CSV</button></div></> : <p className="empty-state">No teams generated yet.</p>}
          </section>
        </div>
      </>}
    </main>
  </>;
}

const legacyRoutes = {
  "/pages/index.html": "/",
  "/pages/organizer-login.html": "/organizer/login",
  "/pages/organizer-signup.html": "/organizer/signup",
  "/pages/participant-login.html": "/participant/login",
  "/pages/participant-signup.html": "/participant/signup",
  "/pages/organizer-dashboard.html": "/organizer/dashboard",
  "/pages/participant-dashboard.html": "/participant/dashboard",
  "/pages/create-hackathon.html": "/organizer/hackathons/new",
  "/pages/organizer-tool.html": "/organizer/formation"
};

export default function App() {
  const pathname = legacyRoutes[window.location.pathname] || window.location.pathname;
  if (pathname === "/") return <HomePage />;
  if (pathname === "/organizer/login") return <AuthPage role="organizer" signup={false} />;
  if (pathname === "/organizer/signup") return <AuthPage role="organizer" signup />;
  if (pathname === "/participant/login") return <AuthPage role="participant" signup={false} />;
  if (pathname === "/participant/signup") return <AuthPage role="participant" signup />;
  if (pathname === "/organizer/dashboard") return <OrganizerDashboard />;
  if (pathname === "/participant/dashboard") return <ParticipantDashboard />;
  if (pathname === "/organizer/hackathons/new") return <CreateHackathonPage />;
  if (pathname === "/organizer/formation") return <FormationWorkspace />;
  return <main className="not-found"><Wordmark /><h1>Page not found</h1><a href="/">Return to Formfactor</a></main>;
}
