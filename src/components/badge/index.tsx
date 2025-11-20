import Badge from "./Badge";

export default function SampleBadges() {
  return (
    <main className="px-8 flex flex-col justify-center gap-4">
      <h1 className="font-['Permanent_Marker'] text-4xl mb-8 translate-x-30">
        {" "}
        Badges
      </h1>
      <div className="flex items-center gap-10">
        <h2 className="text-2xl font-['Permanent_Marker'] text-[#666]">
          Sqaure
        </h2>
        <figure className="flex items-center gap-4">
          <Badge>Badge</Badge>
          <Badge color="red">Badge</Badge>
          <Badge color="yellow">Badge</Badge>
          <Badge color="green">Badge</Badge>
          <Badge color="blue">Badge</Badge>
          <Badge color="indigo">Badge</Badge>
          <Badge color="purple">Badge</Badge>
          <Badge color="pink">Badge</Badge>
        </figure>
      </div>

      <div className="flex items-center gap-10 pl-8">
        <h2 className="text-2xl font-['Permanent_Marker'] text-[#666]">Pill</h2>
        <figure className="flex items-center gap-4">
          <Badge variant="pill">Badge</Badge>
          <Badge color="red" variant="pill">
            Badge
          </Badge>
          <Badge color="yellow" variant="pill">
            Badge
          </Badge>
          <Badge color="green" variant="pill">
            Badge
          </Badge>
          <Badge color="blue" variant="pill">
            Badge
          </Badge>
          <Badge color="indigo" variant="pill">
            Badge
          </Badge>
          <Badge color="purple" variant="pill">
            Badge
          </Badge>
          <Badge color="pink" variant="pill">
            Badge
          </Badge>
        </figure>
      </div>
    </main>
  );
}
