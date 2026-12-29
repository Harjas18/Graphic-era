
import { useMemo, useState } from "react";

const undergraduateDepartments = [
  {
    code: "AE",
    name: "Aerospace Engineering",
    duration: "3 Years, 4 Years",
    courses: [
      ["B.Sc Aeronautics", "3 Years"],
      ["B.Tech Aerospace Engineering", "4 Years"],
      ["B.Tech Aerospace Engineering with specialization in Space Technology", "4 Years"],
    ],
  },
  {
    code: "B",
    name: "Biosciences",
    duration: "3 Years",
    courses: [
      ["B.Sc (Hons.) Biotechnology", "3 Years"],
      ["B.Sc (Hons.) Forensic Science", "3 Years"],
    ],
  },
  {
    code: "B",
    name: "Biotechnology",
    duration: "4 Years",
    courses: [["B.Tech Biotechnology", "4 Years"]],
  },
  {
    code: "CE",
    name: "Civil Engineering",
    duration: "4 Years",
    courses: [
      ["B.Tech Civil Engineering", "4 Years"],
      ["B.Tech Civil Engineering (Working Professionals)", "4 Years"],
      ["B.Tech Civil Engineering with specialization in Construction Management", "4 Years"],
      ["B.Tech Civil Engineering with specialization in GIS & Remote Sensing", "4 Years"],
    ],
  },
  {
    code: "C",
    name: "Commerce",
    duration: "3 Years",
    courses: [
      ["B.Com (Hons.)", "3 Years"],
      ["B.Com (Hons.) Accounting, Auditing & Taxation", "3 Years"],
      ["B.Com (Hons.) Banking & Finance", "3 Years"],
      ["B.Com (Hons.) Corporate Accounting and Financial Analysis with CMA, US", "3 Years"],
      ["B.Com (Hons.) Integrated with US CPA in Corporate Finance", "3 Years"],
      ["B.Com (Hons.) International Finance and Accounting with ACCA, UK", "3 Years"],
      ["B.Com (Hons.) with research", "3 Years"],
      ["B.Voc BFSI", "3 Years"],
    ],
  },
  {
    code: "CA",
    name: "Computer Applications",
    duration: "3 Years",
    courses: [
      ["B.Sc", "3 Years"],
      ["B.Sc (Hons.) Computer Science", "3 Years"],
      ["B.Sc Computer Science", "3 Years"],
      ["B.Sc IT", "3 Years"],
      ["B.Sc IT Industry Integrated", "3 Years"],
      ["B.Sc. (Hons.) IT", "3 Years"],
      ["BCA", "3 Years"],
      ["BCA (Hons.)", "3 Years"],
      ["BCA (Hons.) AI & DS", "3 Years"],
      ["BCA (Hons.) Cyber Security", "3 Years"],
      ["BCA Cyber Security", "3 Years"],
      ["BCA Industry Integrated", "3 Years"],
    ],
  },
  {
    code: "CS",
    name: "Computer Science Engineering",
    duration: "4 Years",
    courses: [
      ["B.Tech CSE", "4 Years"],
      ["B.Tech CSE (Hons.) with specialization in AI & DS", "4 Years"],
      ["B.Tech CSE (Hons.) with specialization in AI & ML", "4 Years"],
      ["B.Tech CSE (Hons.) with specialization in Cyber Security", "4 Years"],
      ["B.Tech CSE (Hons.) with specialization in Generative AI", "4 Years"],
      ["B.Tech CSE AI & DS", "4 Years"],
      ["B.Tech CSE AI & ML", "4 Years"],
      ["B.Tech CSE Cyber Security", "4 Years"],
      ["B.Tech CSE Regional Language Quota", "4 Years"],
    ],
  },
  {
    code: "D",
    name: "Design",
    duration: "3 Years",
    courses: [
      ["B.Des Animation & Game Design", "3 Years"],
      ["B.Des Graphic & Visual Communication Design", "3 Years"],
      ["B.Des Industrial Product Design", "3 Years"],
      ["B.Des User Experience & Interaction Design", "3 Years"],
    ],
  },
  {
    code: "ES",
    name: "Earth Sciences",
    duration: "3 Years",
    courses: [
      ["B.Sc (Hons.) Geology", "3 Years"],
      ["B.Sc Geology", "3 Years"],
    ],
  },
  {
    code: "EE",
    name: "Electrical Engineering",
    duration: "4 Years",
    courses: [["B.Tech Electrical & Computer Engineering", "4 Years"]],
  },
  {
    code: "EC",
    name: "Electronics & Communication Engineering",
    duration: "4 Years",
    courses: [
      ["B.Tech ECE", "4 Years"],
      ["B.Tech ECE (VLSI Design and Technology)", "4 Years"],
      ["B.Tech ECE (Working Professionals)", "4 Years"],
      ["B.Tech ECE with optional specialization in Embedded Sytems and Robotics (ESR)", "4 Years"],
      ["B.Tech ECE with optional specialization in Internet of Things (IoT)", "4 Years"],
    ],
  },
  {
    code: "FS",
    name: "Food Science & Technology",
    duration: "3 Years",
    courses: [
      ["B.Sc (Hons.) Food Technology", "3 Years"],
      ["B.Sc Food Technology", "3 Years"],
      ["B.Sc Nutrition & Dietetics", "3 Years"],
      ["B.Sc. (Hons.) Nutrition & Dietetics", "3 Years"],
    ],
  },
  {
    code: "HM",
    name: "Hospitality Management",
    duration: "3 Years",
    courses: [
      ["B.Sc. in Hotel Management", "3 Years"],
      ["BHM", "3 Years"],
    ],
  },
  {
    code: "HS",
    name: "Humanities & Social Sciences",
    duration: "3 Years",
    courses: [
      ["B.A.", "3 Years"],
      ["B.A. (Hons.) Economics", "3 Years"],
      ["B.A. (Hons.) English", "3 Years"],
      ["B.A. (Hons.) Political Science", "3 Years"],
      ["B.A. (Hons.) Psychology", "3 Years"],
      ["B.A. (Hons.) Sociology", "3 Years"],
    ],
  },
  {
    code: "L",
    name: "Law",
    duration: "3 Years",
    courses: [
      ["BA LLB (Hons.)", "3 Years"],
      ["BBA LLB (Hons.)", "3 Years"],
      ["LLB (Hons.)", "3 Years"],
    ],
  },
  {
    code: "M",
    name: "Management",
    duration: "3 Years",
    courses: [
      ["BBA", "3 Years"],
      ["BBA (Hons.)", "3 Years"],
      ["BBA (Hons.) International Finance and Accounting with ACCA", "3 Years"],
      ["BBA (Hons.) with specialization in AI & DS", "3 Years"],
      ["BBA (Hons.) with specialization in Aviation Management", "3 Years"],
      ["BBA (Hons.) with specialization in E-Commerce and Digital Marketing", "3 Years"],
      ["BBA (Hons.) with specialization in Entrepreneurship", "3 Years"],
      ["BBA (Hons.) with specialization in Hospital Administration", "3 Years"],
      ["BBA International Finance and Accounting with ACCA", "3 Years"],
      ["BBA with specialization in AI & DS", "3 Years"],
      ["BBA with specialization in Aviation Management", "3 Years"],
      ["BBA with specialization in E-Commerce and Digital Marketing", "3 Years"],
      ["BBA with specialization in Entrepreneurship", "3 Years"],
      ["BBA with specialization in Hospital Administration", "3 Years"],
    ],
  },
  {
    code: "ME",
    name: "Mechanical Engineering",
    duration: "4 Years",
    courses: [
      ["B.Tech ME", "4 Years"],
      ["B.Tech ME (Hons.) with specialization in Automobile", "4 Years"],
      ["B.Tech ME (Hons.) with specialization in Robotics & Automation", "4 Years"],
      ["B.Tech ME with minor specialization in Computer Science", "4 Years"],
    ],
  },
  {
    code: "M",
    name: "Microbiology",
    duration: "3 Years",
    courses: [
      ["B.Sc (Hons.) Microbiology", "3 Years"],
      ["B.Sc Microbiology", "3 Years"],
    ],
  },
  {
    code: "N",
    name: "Nursing",
    duration: "3 Years",
    courses: [["B.Sc Nursing", "3 Years"]],
  },
  {
    code: "P",
    name: "Paramedical",
    duration: "3 Years",
    courses: [
      ["B.Sc Anaesthesia Technology", "3 Years"],
      ["B.Sc Cardiac Perfusion Technology", "3 Years"],
      ["B.Sc Clinical Psychology", "3 Years"],
      ["B.Sc Critical Care", "3 Years"],
      ["B.Sc Medical Microbiology", "3 Years"],
      ["B.Sc Operation Theatre", "3 Years"],
      ["B.Sc Optometry", "3 Years"],
      ["B.Sc Renal Dialysis", "3 Years"],
      ["B.Sc Respiratory Therapy", "3 Years"],
      ["BMLT", "3 Years"],
      ["BMRIT", "3 Years"],
      ["BPH", "3 Years"],
      ["BPT", "3 Years"],
    ],
  },
];

const postgraduateDepartments = [
  {
    code: "AS",
    name: "Allied Sciences",
    duration: "2 Years",
    courses: [
      ["M.Sc Chemistry", "2 Years"],
      ["M.Sc EVS", "2 Years"],
    ],
  },
  {
    code: "B",
    name: "Biosciences",
    duration: "2 Years",
    courses: [
      ["M.Sc Bioinformatics", "2 Years"],
      ["M.Sc Biotechnology", "2 Years"],
    ],
  },
  {
    code: "CE",
    name: "Civil Engineering",
    duration: "2 Years",
    courses: [
      ["M.Tech Structural Engineering", "2 Years"],
      ["M.Tech Structural Engineering (Working Professionals)", "2 Years"],
    ],
  },
  {
    code: "CA",
    name: "Computer Applications",
    duration: "2 Years",
    courses: [
      ["M.Sc IT", "2 Years"],
      ["MCA", "2 Years"],
      ["MCA AI & DS", "2 Years"],
    ],
  },
  {
    code: "CS",
    name: "Computer Science Engineering",
    duration: "2 Years",
    courses: [["M.Tech CSE", "2 Years"]],
  },
  {
    code: "D",
    name: "Design",
    duration: "2 Years",
    courses: [
      ["M.Des", "2 Years"],
      ["M.Des Design Futures", "2 Years"],
      ["M.Des Graphic & Visual Communication Design", "2 Years"],
      ["M.Des Industrial Product Design", "2 Years"],
      ["M.Des User Experience & Interaction Design", "2 Years"],
    ],
  },
  {
    code: "ES",
    name: "Earth Sciences",
    duration: "2 Years",
    courses: [["M.Sc Applied Geology", "2 Years"]],
  },
  {
    code: "EE",
    name: "Electrical Engineering",
    duration: "2 Years",
    courses: [["M.Tech Electric Vehicle Technology", "2 Years"]],
  },
  {
    code: "EC",
    name: "Electronics & Communication Engineering",
    duration: "2 Years",
    courses: [["M.Tech Biomedical Engineering", "2 Years"]],
  },
  {
    code: "FS",
    name: "Food Science & Technology",
    duration: "2 Years",
    courses: [
      ["M.Sc Food Technology", "2 Years"],
      ["M.Sc Foods & Nutrition", "2 Years"],
    ],
  },
  {
    code: "HM",
    name: "Hospitality Management",
    duration: "2 Years",
    courses: [["MHM", "2 Years"]],
  },
  {
    code: "HS",
    name: "Humanities & Social Sciences",
    duration: "2 Years",
    courses: [
      ["M.A. Applied Psychology", "2 Years"],
      ["M.A. Economics", "2 Years"],
      ["M.A. English", "2 Years"],
      ["M.A. Political Science", "2 Years"],
      ["M.A. Sociology", "2 Years"],
    ],
  },
  {
    code: "L",
    name: "Law",
    duration: "2 Years",
    courses: [["LLM", "2 Years"]],
  },
  {
    code: "M",
    name: "Management",
    duration: "2 Years",
    courses: [
      ["MBA", "2 Years"],
      ["MBA AI & DS", "2 Years"],
      ["MBA IMPACT", "2 Years"],
      ["MBA with specialization in Banking & Finance", "2 Years"],
      ["MBA with specialization in Branding & Advertising", "2 Years"],
      ["MBA with specialization in Business Analytics", "2 Years"],
      ["MBA with specialization in Digital Marketing", "2 Years"],
      ["MBA with specialization in Entrepreneurship", "2 Years"],
      ["MBA with specialization in Finance", "2 Years"],
      ["MBA with specialization in Human Resource", "2 Years"],
      ["MBA with specialization in International Business", "2 Years"],
      ["MBA with specialization in Logistics and Supply Chain Management", "2 Years"],
      ["MBA with specialization in Marketing", "2 Years"],
      ["MBA with specialization in Retail Management", "2 Years"],
      ["MBA with specialization in Sports Management", "2 Years"],
    ],
  },
  {
    code: "MB",
    name: "Microbiology",
    duration: "2 Years",
    courses: [["M.Sc Microbiology", "2 Years"]],
  },
];

const diplomaDepartments = [
  {
    code: "HM",
    name: "Hospitality Management",
    duration: "3 - 6 Months, 1 - 2 Years, 6 Months, 6 Months - 1 Year",
    courses: [
      ["Certificate Course in Hotel Operations (CCHO)", "Certificate · 3 - 6 Months"],
      ["Diploma in Hotel Management (Industry Integrated)", "Diploma · 1 - 2 Years"],
      ["Executive Development Program in Hospitality Management", "Executive · 6 Months"],
      ["Hotel Operations", "Certificate · 6 Months - 1 Year"],
    ],
  },
];




const tabs = ["Undergraduate", "Postgraduate", "Diploma & More"];

function Programmes() {
  const [activeTab, setActiveTab] = useState("Undergraduate");
  const [selectedDepartment, setSelectedDepartment] = useState(
    "Aerospace Engineering"
  );
  const [search, setSearch] = useState("");

  const departmentSets = {
    Undergraduate: undergraduateDepartments,
    Postgraduate: postgraduateDepartments,
    "Diploma & More": diplomaDepartments,
  };

  const departments = departmentSets[activeTab];

  const activeDepartment =
    departments.find((department) => department.name === selectedDepartment) ||
    departments[0];

  const totalUG = undergraduateDepartments.reduce(
    (total, department) => total + department.courses.length,
    0
  );

  const totalPG = postgraduateDepartments.reduce(
    (total, department) => total + department.courses.length,
    0
  );

  const totalDiploma = diplomaDepartments.reduce(
    (total, department) => total + department.courses.length,
    0
  );

  const filteredDepartments = departments.filter((department) =>
    department.name.toLowerCase().includes(search.toLowerCase()) ||
    department.courses.some(([course]) =>
      course.toLowerCase().includes(search.toLowerCase())
    )
  );

  const filteredCourses = activeDepartment.courses.filter(([course]) =>
    course.toLowerCase().includes(search.toLowerCase())
  );

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSelectedDepartment(departmentSets[tab][0].name);
    setSearch("");
  };

  const selectDepartment = (department) => {
    setSelectedDepartment(department.name);
    setSearch("");
  };

  return (
    <section
      id="programmes"
      className="bg-[#F4F4FC] px-5 py-20 md:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADER */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#2455C5]">
             PROGRAMMES
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#10264B] md:text-5xl">
            Find the programme
            <span className="block text-[#2455C5]">
              that moves you forward.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600">
            Explore a wide range of industry-focused programmes and discover
            the right path for your ambitions at Graphic Era.
          </p>
        </div>

        {/* CATEGORY SELECTORS */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">

          {tabs.map((tab) => {
            const count =
              tab === "Undergraduate"
                ? totalUG
                : tab === "Postgraduate"
                ? totalPG
                : totalDiploma;

            return (
              <button
                key={tab}
                onClick={() => changeTab(tab)}
                className={`group flex items-center justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                  activeTab === tab
                    ? "border-[#10264B] bg-[#10264B] text-white shadow-xl"
                    : "border-gray-200 bg-white text-[#10264B] hover:-translate-y-1 hover:border-[#2455C5] hover:shadow-lg"
                }`}
              >
                <div>
  <p className="text-xs font-bold sm:text-sm">{tab}</p>
  <p
    className={`mt-1 text-[10px] sm:text-xs ${
      activeTab === tab
        ? "text-white/70"
        : "text-gray-500"
    }`}
  >
    Explore programmes
  </p>
</div>

                <div className="text-right">
                  <span
                    className={`block text-3xl font-extrabold ${
                      activeTab === tab
                        ? "text-[#FFC51B]"
                        : "text-[#2455C5]"
                    }`}
                  >
                    {count}
                  </span>
                  <span className="text-xs">Programmes</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* MAIN EXPLORER PANEL */}
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">

          <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr]">

            {/* LEFT DEPARTMENT SIDEBAR */}
            <aside className="border-b border-gray-200 bg-[#FAFAFE] p-5 lg:border-b-0 lg:border-r lg:p-6">

              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2455C5]">
                  EXPLORE BY
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#10264B]">
                  Departments
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Select a department to explore its programmes.
                </p>
              </div>

              {/* SEARCH */}
              <div className="relative mb-5">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  ⌕
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search departments or courses..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition focus:border-[#2455C5] focus:ring-2 focus:ring-[#2455C5]/10"
                />
              </div>

              {/* DEPARTMENT LIST */}
              <div className="flex gap-2 overflow-x-auto pb-2 lg:max-h-[480px] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0">

                {filteredDepartments.map((department) => (
                  <button
                    key={department.name}
                    onClick={() => selectDepartment(department)}
                    className={`flex min-w-[220px] shrink-0 items-center gap-3 rounded-xl p-3 text-left transition-all duration-200 lg:min-w-0 ${
                      activeDepartment.name === department.name
                        ? "bg-[#10264B] text-white shadow-md"
                        : "bg-white text-[#10264B] hover:bg-[#EEF1FC]"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                        activeDepartment.name === department.name
                          ? "bg-[#FFC51B] text-[#10264B]"
                          : "bg-[#E9EDFA] text-[#2455C5]"
                      }`}
                    >
                      {department.code}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-5">
                        {department.name}
                      </span>

                      <span
                        className={`mt-1 block text-xs ${
                          activeDepartment.name === department.name
                            ? "text-white/65"
                            : "text-gray-500"
                        }`}
                      >
                        {department.courses.length} programmes
                      </span>
                    </span>

                    <span className="text-lg">›</span>
                  </button>
                ))}

                {filteredDepartments.length === 0 && (
                  <p className="py-5 text-center text-sm text-gray-500">
                    No departments or courses found.
                  </p>
                )}
              </div>
            </aside>

            {/* RIGHT COURSE CONTENT */}
            <div className="min-w-0 p-5 md:p-8 lg:p-10">

              {/* DEPARTMENT BANNER */}
              <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-[#10264B] via-[#183B70] to-[#2455C5] p-7 text-white md:p-10">

                <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border border-white/10" />

                <div className="relative z-10">

                  <span className="inline-flex rounded-full bg-[#FFC51B] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#10264B]">
                    {activeTab}
                  </span>

                  <h3 className="mt-5 max-w-2xl text-2xl font-extrabold leading-tight md:text-4xl">
                    {activeDepartment.name}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                    Discover specialised programmes designed to build
                    knowledge, develop practical skills and prepare you
                    for your professional journey.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">

                    <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                      <p className="text-2xl font-extrabold text-[#FFC51B]">
                        {activeDepartment.courses.length}
                      </p>
                      <p className="text-xs text-white/70">
                        Programmes
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                      <p className="text-lg font-bold text-white">
                        {activeDepartment.duration}
                      </p>
                      <p className="text-xs text-white/70">
                        Duration
                      </p>
                    </div>

                  </div>
                </div>
              </div>

              {/* COURSE LIST HEADER */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#2455C5]">
                    AVAILABLE COURSES
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-[#10264B]">
                    Explore Programmes
                  </h3>
                </div>

                <span className="rounded-full bg-[#EEF1FC] px-4 py-2 text-xs font-bold text-[#2455C5]">
                  {filteredCourses.length} Courses
                </span>
              </div>

              {/* COURSE CARDS */}
              <div className="space-y-3">

                {filteredCourses.map(([course, duration], index) => (
                  <div
                    key={course}
                    className="group flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:border-[#2455C5] hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-4">

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF1FC] text-sm font-extrabold text-[#2455C5] transition group-hover:bg-[#FFC51B] group-hover:text-[#10264B]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0">
                        <h4 className="text-sm font-bold leading-6 text-[#10264B] md:text-base">
                          {course}
                        </h4>

                        <p className="mt-1 text-xs text-gray-500">
                          Full-time · {duration}
                        </p>
                      </div>
                    </div>

                    <a
  href="#apply"
  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FFC51B] px-5 py-2.5 text-xs font-extrabold text-[#10264B] transition hover:bg-[#eeb400]"
>
  Apply Now
  <span>→</span>
</a>
                  </div>
                ))}

                {filteredCourses.length === 0 && (
                  <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center">
                    <p className="font-semibold text-[#10264B]">
                      No matching courses found.
                    </p>
                    <p className="mt-2 text-sm text-gray-500">
                      Try another search term.
                    </p>
                  </div>
                )}

              </div>

             

            </div>
          </div>
        </div>

      </div>
      {/* BOTTOM CTA */}
        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-gray-500 sm:text-base">
            Still have questions? Our admission counsellors are here to help.
          </p>

          <a
            href="#apply"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#10264B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#2455C5] sm:text-base"
          >
            Enquire Now
            <span className="text-xl">→</span>
          </a>
        </div>
    </section>
  );
}

export default Programmes;
