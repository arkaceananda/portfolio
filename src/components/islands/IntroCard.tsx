import ProfileCard from "@/components/ProfileCard";

export default function IntroCard() {
  return (
    <ProfileCard
      avatarUrl="/avatar-1120.webp"
      avatarSrcSet="/avatar-560.webp 560w, /avatar-1120.webp 1120w"
      avatarSizes="(max-width: 640px) 85vw, 340px"
      avatarWidth={1120}
      avatarHeight={1494}
      name="Arka Aceananda"
      title="Android Developer"
      handle=""
      status="Junior Developer"
      statusColor="#4ade80"
      contactText="Contact"
      onContactClick={() => {
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
      }}
      theme="dark"
      enableTilt={false}
      intro={false}
    />
  );
}
