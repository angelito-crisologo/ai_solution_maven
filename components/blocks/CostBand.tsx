import { costBand } from "@/content/pages";
import { h3Class } from "@/lib/ui";
import { CheckBold } from "../Icons";

/** The navy "Cost and your IT team" band, on Home and Services. */
export function CostBand() {
  const { heading, costs, itTeam } = costBand;
  return (
    <section aria-labelledby="h-cost" className="on-navy bg-navy-900 px-gutter py-section">
      <div className="mx-auto flex max-w-content flex-col gap-stack">
        <h2 id="h-cost" className="m-0 text-h2 text-white">
          {heading}
        </h2>
        <div className="grid grid-cols-1 gap-[clamp(28px,5vw,72px)] two:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <h3 className={`${h3Class} !text-white`}>{costs.heading}</h3>
            <p className="m-0 text-navy-100">{costs.text}</p>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <h3 className={`${h3Class} !text-white`}>{itTeam.heading}</h3>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-navy-100">
              {itTeam.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckBold />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
