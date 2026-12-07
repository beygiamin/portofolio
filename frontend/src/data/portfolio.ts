import angularIcon from "../../assets/icons/technologies/angular.svg";
import csharpIcon from "../../assets/icons/technologies/csharp.svg";
import hibernateIcon from "../../assets/icons/technologies/hibernate.svg";
import javaIcon from "../../assets/icons/technologies/java.svg";
import javascriptIcon from "../../assets/icons/technologies/javascript.svg";
import microsoftSqlServerIcon from "../../assets/icons/technologies/microsoftsqlserver.svg";
import nextjsIcon from "../../assets/icons/technologies/nextjs.svg";
import rustIcon from "../../assets/icons/technologies/rust.svg";
import springIcon from "../../assets/icons/technologies/spring.svg";
import tauriIcon from "../../assets/icons/technologies/tauri.svg";
import typescriptIcon from "../../assets/icons/technologies/typescript.svg";
import viteIcon from "../../assets/icons/technologies/vite.svg";
import dotnetIcon from "../../assets/icons/dotnet.svg";
import mongodbIcon from "../../assets/icons/mongodb.svg";
import reactIcon from "../../assets/icons/react.svg";

export interface Technology {
     name: string;
     icon?: string;
     iconClass?: string;
}

export interface Experience {
     id: "sepidz" | "iraniExpert";
     company: string;
     technologies: string[];
}

export interface TechnologyGroup {
     id: "backend" | "frontend" | "databases";
     icon: string;
     tone: "blue" | "pink" | "green";
     technologies: Technology[];
}

export interface Project {
     id: "vidly" | "loomi";
     stack: string[];
     repository: string;
}

export const experiences: Experience[] = [
     {
          id: "sepidz",
          company: "Sepidz",
          technologies: [
               "React",
               "Next.js",
               "C#",
               "ASP.NET Core",
               "EF Core",
               "SQL Server",
               "Angular",
               "Clean Architecture",
               "DDD",
               "Docker",
          ],
     },
     {
          id: "iraniExpert",
          company: "IraniExpert",
          technologies: [
               "Angular",
               ".NET",
               "TypeScript",
               "RxJS",
               "SSG / SSR",
               "Node.js",
               "Express",
          ],
     },
];

export const technologyGroups: TechnologyGroup[] = [
     {
          id: "backend",
          icon: dotnetIcon,
          tone: "blue",
          technologies: [
               { name: "C#", icon: csharpIcon },
               { name: ".NET", icon: dotnetIcon },
               { name: "Java", icon: javaIcon },
               { name: "Spring", icon: springIcon },
               { name: "Spring Boot", icon: springIcon },
               { name: "JDBC / JPA", icon: javaIcon },
               { name: "Hibernate", icon: hibernateIcon },
               {
                    name: "Rust",
                    icon: rustIcon,
                    iconClass: "technology-icon-invert",
               },
               { name: "Tauri", icon: tauriIcon },
          ],
     },
     {
          id: "frontend",
          icon: reactIcon,
          tone: "pink",
          technologies: [
               { name: "Angular", icon: angularIcon },
               { name: "React", icon: reactIcon },
               { name: "Next.js", icon: nextjsIcon },
               { name: "Vite", icon: viteIcon },
               { name: "JavaScript", icon: javascriptIcon },
               { name: "TypeScript", icon: typescriptIcon },
          ],
     },
     {
          id: "databases",
          icon: mongodbIcon,
          tone: "green",
          technologies: [
               { name: "SQL", icon: microsoftSqlServerIcon },
               { name: "MongoDB", icon: mongodbIcon },
          ],
     },
];

export const projects: Project[] = [
     {
          id: "vidly",
          stack: [
               "Node.js",
               "Express",
               "MongoDB",
               "Pug",
               "Joi",
               "Jest",
               "TDD",
               "DDD",
          ],
          repository: "https://github.com/beygiamin/vidly-practice-api",
     },
     {
          id: "loomi",
          stack: ["React", "Rust", "Tauri", "Vite"],
          repository: "https://github.com/beygiamin/Loomi",
     },
];

export const socialLinks = [
     { label: "GitHub", href: "https://github.com/beygiamin", tone: "github" },
     { label: "Telegram", href: "https://t.me/beygi_a", tone: "telegram" },
     {
          label: "Instagram",
          href: "https://www.instagram.com/beygi_a/",
          tone: "instagram",
     },
     { label: "Letterboxd", href: "https://boxd.it/7WykT", tone: "letterboxd" },
] as const;

export const contactEmail = "a.beygi2000@gmail.com";
