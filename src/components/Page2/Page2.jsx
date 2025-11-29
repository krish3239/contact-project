// src/components/Page2/Page2.jsx
import { useEffect, useState, useRef } from "react";
import { getContacts } from "../../services/api";
import gsap from "gsap";

function Page2() {
  const [contacts, setContacts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const detailsRef = useRef(null);
  const cardRefs = useRef([]);
  const svgRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const data = await getContacts();
        setContacts(data);
        setFiltered(data);
        setSelectedContact(data[0]); // select first by default
      } catch (err) {
        setError("Failed to load contacts. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  useEffect(() => {
    const lower = searchTerm.toLowerCase();
    const filteredList = contacts.filter((c) =>
      c.name.toLowerCase().includes(lower)
    );
    setFiltered(filteredList);
    if (filteredList.length > 0) {
      setSelectedContact(filteredList[0]);
    } else {
      setSelectedContact(null);
    }
  }, [searchTerm, contacts]);

  // Animate details panel when contact changes
  useEffect(() => {
    if (selectedContact && detailsRef.current) {
      // Skip animation on first load to prevent conflicts
      if (!hasAnimatedRef.current) {
        hasAnimatedRef.current = true;
        gsap.set(detailsRef.current, { opacity: 1, y: 0 });
        gsap.set(cardRefs.current, { opacity: 1, y: 0, scale: 1 });
        
        // Animate SVG on first load
        if (svgRef.current) {
          const circles = svgRef.current.querySelectorAll('circle');
          gsap.fromTo(circles,
            { scale: 0, opacity: 0, transformOrigin: "center" },
            { 
              scale: 1, 
              opacity: 1, 
              duration: 0.8,
              stagger: 0.1,
              ease: "elastic.out(1, 0.5)",
              delay: 0.3
            }
          );
        }
        return;
      }

      // Animate subsequent contact changes
      const tl = gsap.timeline();
      
      // Fade out
      tl.to(detailsRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.15,
        ease: "power2.in"
      })
      // Fade in with stagger
      .set(detailsRef.current, { y: -20 })
      .to(detailsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out"
      })
      .fromTo(cardRefs.current,
        { opacity: 0, y: 10, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: "back.out(1.2)"
        },
        "-=0.2"
      );
      
      // Subtle SVG animation on contact change
      if (svgRef.current) {
        const circles = svgRef.current.querySelectorAll('circle');
        gsap.to(circles, {
          scale: 1.05,
          opacity: 0.15,
          duration: 0.3,
          stagger: 0.05,
          yoyo: true,
          repeat: 1,
          ease: "power1.inOut"
        });
      }
    }
  }, [selectedContact]);

  return (
    <section className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left pane - list + search */}
        <div className="md:w-1/2 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col">
          <div className="p-4 md:p-6 border-b border-slate-800">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">
              Contacts
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Data from jsonplaceholder /users
            </p>
            <div className="mt-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-2xl bg-slate-900/60 border border-slate-700 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                />
                <span className="absolute inset-y-0 right-3 flex items-center text-slate-500 text-xs">
                  {filtered.length}
                </span>
              </div>
            </div>
          </div>

          {/* Contacts list */}
          <div className="flex-1 overflow-y-auto">
            {loading && (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                Loading contacts...
              </div>
            )}

            {error && !loading && (
              <div className="p-4 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            {!loading && !error && filtered.length === 0 && (
              <div className="p-4 text-slate-400 text-sm text-center">
                No contacts found.
              </div>
            )}

            {!loading &&
              !error &&
              filtered.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={`w-full text-left px-4 md:px-6 py-3 border-b border-slate-800 flex items-center gap-3 hover:bg-slate-800/70 transition ${
                    selectedContact?.id === contact.id ? "bg-slate-800" : ""
                  }`}
                >
                  {/* Avatar */}
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-xs font-semibold uppercase">
                    {contact.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">
                      {contact.name}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {contact.email}
                    </p>
                  </div>
                </button>
              ))}
          </div>
        </div>

        {/* Right pane - details */}
        <div className="md:w-1/2 p-5 md:p-8 flex flex-col justify-center bg-gradient-to-br from-slate-900 to-slate-950 relative overflow-hidden">
          {/* Animated SVG Background */}
          <svg 
            ref={svgRef}
            className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" 
            viewBox="0 0 400 400"
          >
            <circle cx="100" cy="100" r="60" fill="url(#grad1)" />
            <circle cx="320" cy="150" r="40" fill="url(#grad2)" />
            <circle cx="200" cy="280" r="80" fill="url(#grad1)" />
            <circle cx="80" cy="320" r="50" fill="url(#grad2)" />
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>

          {!selectedContact ? (
            <div className="text-center text-slate-400 text-sm relative z-10">
              Select a contact to see details
            </div>
          ) : (
            <div ref={detailsRef} className="space-y-6 relative z-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-sky-400">
                  Contact Details
                </p>
                <h3 className="mt-2 text-2xl md:text-3xl font-semibold">
                  {selectedContact.name}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  @{selectedContact.username}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div 
                  ref={el => cardRefs.current[0] = el}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs text-slate-400 mb-1">Email</p>
                  <p className="font-medium break-words">
                    {selectedContact.email}
                  </p>
                </div>

                <div 
                  ref={el => cardRefs.current[1] = el}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs text-slate-400 mb-1">Phone</p>
                  <p className="font-medium break-words">
                    {selectedContact.phone}
                  </p>
                </div>

                <div 
                  ref={el => cardRefs.current[2] = el}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs text-slate-400 mb-1">Website</p>
                  <p className="font-medium break-words">
                    {selectedContact.website}
                  </p>
                </div>

                <div 
                  ref={el => cardRefs.current[3] = el}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs text-slate-400 mb-1">Company</p>
                  <p className="font-medium break-words">
                    {selectedContact.company?.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {selectedContact.company?.catchPhrase}
                  </p>
                </div>
              </div>

              <div 
                ref={el => cardRefs.current[4] = el}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-sm backdrop-blur-sm"
              >
                <p className="text-xs text-slate-400 mb-1">Address</p>
                <p className="font-medium">
                  {selectedContact.address?.suite},{" "}
                  {selectedContact.address?.street}
                </p>
                <p className="text-slate-300">
                  {selectedContact.address?.city}{" "}
                  {selectedContact.address?.zipcode}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Page2;