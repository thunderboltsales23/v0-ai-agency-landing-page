import Image from "next/image"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

const team = [
  {
    name: "Dr. Aris Thorne",
    title: "Chief of Agentic Logic",
    image: "/images/team/dr-aris-thorne.jpg",
    quote:
      "I architect digital clones of your top sales performers.",
  },
  {
    name: "Lena Soule",
    title: "Conversion Strategist",
    image: "/images/team/lena-soule.jpg",
    quote:
      "We don't design for clicks. We design for 'Yes'.",
  },
  {
    name: "Kaelen Voss",
    title: "Lead Systems Designer",
    image: "/images/team/kaelen-voss.jpg",
    quote:
      "Friction is the enemy. I design the 'Slide' to the close.",
  },
]

export function StrikeTeam() {
  return (
    <section id="team" className="px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            The Team
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground md:text-5xl">
            The Strike Team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            The minds behind your revenue machine.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.15}>
              <div className="glass-card glass-card-hover group flex flex-col items-center rounded-xl p-6 text-center">
                <div className="relative size-28 overflow-hidden rounded-full border-2 border-border transition-colors group-hover:border-primary/40">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="font-mono text-xs text-primary">
                  {member.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground italic">
                  {`"${member.quote}"`}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
