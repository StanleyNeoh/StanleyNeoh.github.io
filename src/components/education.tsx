import Image from "next/image";
import { Plus } from "lucide-react";
import { publicPath } from "@/lib/public-path";
import { SectionHead } from "./section-head";
import "./education.css";

const courses = [
  ["CO 250", "Introduction to Optimisation", "A"],
  ["CO 342", "Introduction to Graph Theory", "A+"],
  ["CS 341", "Algorithms", "A+"],
  ["MATH 225", "Applied Linear Algebra 2", "A+"],
  ["STAT 333", "Stochastic Processes 1", "A+"],
];

function School({ logo, name, period }: { logo: string; name: string; period: string }) {
  return (
    <div className="school flex items-center">
      <div className={`school-mark school-${logo} flex items-center justify-center`}>
        <Image width={48} height={48} src={publicPath(`/marks/${logo}.png`)} alt="" />
      </div>
      <div>
        <h3>{name}</h3>
        <p className="font-mono">{period}</p>
      </div>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="section shell">
      <SectionHead index="03" title="Education" id="education-heading" />
      <div className="schools grid">
        <article>
          <School logo="nus" name="National University of Singapore" period="Aug 2021 – May 2025" />
          <p>
            BComp (Hons) in Computer Science with a second major in Mathematics. I graduated with a
            4.84/5.00 GPA and made the Dean’s List in both semesters of 2022.
          </p>
          <details>
            <summary className="text-link">
              Lifehack 2022 <Plus size={16} />
            </summary>
            <p>
              As project director, I led a 14-person team running the NUS Computing Club’s flagship
              hackathon. We hosted 579 participants and coordinated 24 judges to review 117 submissions
              in eight hours.
            </p>
          </details>
        </article>
        <article>
          <School logo="waterloo" name="University of Waterloo" period="Fall 2023 · Exchange semester" />
          <p>
            I spent a semester in Waterloo studying optimisation, graph theory, algorithms, applied
            linear algebra and stochastic processes.
          </p>
          <details>
            <summary className="text-link">
              Courses and grades <Plus size={16} />
            </summary>
            <table aria-label="Exchange semester courses and grades" className="w-full">
              <thead className="sr-only">
                <tr>
                  <th>Course code</th>
                  <th>Course</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(([code, name, grade]) => (
                  <tr key={code}>
                    <th scope="row" className="font-mono">
                      {code}
                    </th>
                    <td>{name}</td>
                    <td className="font-mono">{grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </article>
      </div>
    </section>
  );
}
