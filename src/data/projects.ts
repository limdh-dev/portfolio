export type Project = {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
};

// TODO: 실제 프로젝트 정보로 교체하세요.
export const projects: Project[] = [
  {
    title: "프로젝트 이름 1",
    description: "프로젝트에 대한 간단한 설명을 적어주세요.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/ehgus939-spec",
  },
  {
    title: "프로젝트 이름 2",
    description: "맡은 역할과 해결한 문제를 적어주세요.",
    stack: ["React", "Node.js"],
  },
];

export const profile = {
  name: "이름",
  role: "Developer",
  intro: "한 줄 자기소개를 입력하세요.",
  skills: ["TypeScript", "React", "Next.js", "Node.js"],
  email: "you@example.com",
  github: "https://github.com/ehgus939-spec",
};
