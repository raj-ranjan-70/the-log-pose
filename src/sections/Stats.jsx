import { useState, memo } from "react";
import { motion } from "framer-motion";
import CountUp from "../components/CountUp";

const Stats = memo(function Stats({ projectsCount = 0, techCount = 0 }) {
  const [visitorCount] = useState(() => {
    // Persistent visitor simulation using localStorage
    const baseline = 4820;
    const localCount = parseInt(localStorage.getItem("visitor_count") || "0", 10);
    const newCount = localCount + 1;
    localStorage.setItem("visitor_count", newCount.toString());
    return baseline + newCount;
  });

  const stats = [
    { label: "Projects Built", value: projectsCount, suffix: "" },
    { label: "Technologies Used", value: techCount, suffix: "" },
    { label: "Total Visitors", value: visitorCount, suffix: "" },
  ];

  return (
    <section className="w-full py-10 px-6 md:px-12 bg-transparent relative">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="flex flex-col items-center md:items-start p-6 rounded-2xl bg-slate-50/50 border border-slate-100/50 relative group cursor-pointer"
            >
              {/* Green bottom glow accent on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-200 group-hover:bg-[#00FA9A] transition-colors duration-300 rounded-b-2xl" />
              
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans mb-1">
                {stat.label}
              </span>
              
              <span className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight flex items-baseline font-sans">
                {/* We use key={stat.value} to trigger anim on API data arrival */}
                <CountUp to={stat.value} suffix={stat.suffix} key={stat.value} />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Stats;
