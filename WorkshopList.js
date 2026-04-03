import WorkshopCard from "./WorkshopCard";

function WorkshopList() {
  const data = [
    {
      title: "Python for Beginners",
      date: "April 10",
      desc: "Start your coding journey"
    },
    {
      title: "React Mastery",
      date: "April 15",
      desc: "Build modern web apps"
    },
    {
      title: "Cybersecurity Basics",
      date: "April 20",
      desc: "Learn ethical hacking"
    }
  ];

  return (
    <div className="grid">
      {data.map((item, index) => (
        <WorkshopCard key={index} {...item} />
      ))}
    </div>
  );
}

export default WorkshopList;