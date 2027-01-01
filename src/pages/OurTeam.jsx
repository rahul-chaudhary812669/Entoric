
import {
  LuUsers,
  LuLinkedin,
  LuArrowUpRight,
} from "react-icons/lu";

const teamMembers = [
  {
    name: "Team Member Name",
    designation: "Managing Director",
    image: "/images/team/member-1.webp",
  },
  {
    name: "Team Member Name",
    designation: "Director",
    image: "/images/team/member-2.webp",
  },
  {
    name: "Team Member Name",
    designation: "Head of Operations",
    image: "/images/team/member-3.webp",
  },
  {
    name: "Team Member Name",
    designation: "Business Development Head",
    image: "/images/team/member-4.webp",
  },
];

const OurTeam = () => {
  return (
    <section className="w-full bg-white py-16 md:py-20">

     <div className="mx-auto mt-11 max-w-7xl px-5 text-center md:mb-16">

  <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#35C76B]">
    The People Behind Our Progress
  </p>

  <h2 className="mt-1 text-3xl font-bold leading-tight text-black md:text-5xl">
    Meet Our Team
  </h2>

  <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-[#35C76B]" />

  <p className="mx-auto mt-3 max-w-2xl  leading-6 text-black md:text-base">
    Our team brings together experience, dedication and
    industry knowledge to deliver dependable energy
    solutions and build lasting relationships with our
    customers and partners.
  </p>

</div>

     {/* Team Cards */}
<div className="w-full bg-[#081B2D]  px-4 py-8">

  <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

    {teamMembers.map((member, index) => (
      <div
        key={index}
        className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >

        {/* Member Image */}
        <div className="relative h-60 w-full overflow-hidden bg-gray-200 md:h-60">

          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#35C76B] transition-all duration-300 group-hover:w-full" />

        </div>

        {/* Member Details */}
        <div className="p-3 text-center">

          <h3 className="text-base font-bold text-[#081B2D]">
            {member.name}
          </h3>

          <p className="mt-1 text-xs font-medium text-[#269D50]">
            {member.designation}
          </p>

        </div>
      </div>
    ))}

  </div>
</div>

      {/* Bottom Message */}
      <div className="mx-auto mt-14 flex max-w-5xl flex-col items-center gap-3 px-5 text-center">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#35C76B]/10 text-[#269D50]">
          <LuUsers size={25} />
        </div>

        <h3 className="text-xl font-bold text-[#081B2D] md:text-2xl">
          Together, We Power Progress
        </h3>

        <p className="max-w-2xl text-sm leading-7 text-gray-600">
          Every member plays an important role in our commitment
          to quality, innovation and customer satisfaction.
        </p>

      </div>

    </section>
  );
};

export default OurTeam;
