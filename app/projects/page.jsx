import { Button } from "@/components/ui/button";
import { Card, CardDescription } from "@/components/ui/card";
import { Github, Link } from "lucide-react";
import Image from "next/image";
import { cache } from "react";

const getProjects = cache(async () => {
  const baseUrl =
    process.env.NODE_ENV === "production"
      ? process.env.URL
      : process.env.NEXT_PUBLIC_BASE_URL; // Local dev URL from Next.js

  // ? `https://${process.env.URL}` // Netlify URL or production API URL
  if (!baseUrl) {
    throw new Error("Base URL is not set");
  }

  const res = await fetch(`${baseUrl}/api/projects`);
  if (!res.ok) {
    throw new Error(`Failed to fetch projects from ${baseUrl}`);
  }
  // console.log(res);
  return res.json();
});

export default async function ProjectsPage() {
  let projects;

  try {
    projects = await getProjects();
    // console.log(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    projects = []; // Default to an empty array if fetching fails
  }

  return (
    <>
      {/* Desktop */}
      <div className="hidden xl:flex items-center justify-center gap-10">
        <div className="flex flex-col h-screen justify-center gap-5 w-[500px]">
          <div>
            <h1 className="text-5xl leading-tight font-semibold">
              <span className="text-muted-foreground">I enjoy creating</span>{" "}
              <br />
              user-friendly projects
            </h1>
          </div>

          <p>
            I like to explore new ideas and bring them to life by building tools
            or applications that are both practical and exciting. You can check
            out some of these creations, along with others I’ve worked on, on my
            GitHub page.
          </p>

          <Button asChild className="w-[40%] bg-black dark:bg-white">
            <a
              href="https://github.com/amnesia2k"
              target="_blank"
              referrerPolicy="no-referrer"
            >
              View My Github
            </a>
          </Button>
        </div>

        <div className="px-5 overflow-y-scroll h-[500px] w-[450px] flex flex-col gap-10">
          {projects
            .sort((a, b) => b?.id - a?.id)
            .map((item) => (
              <Card
                key={item?.id}
                className="rounded-lg shadow-md dark:shadow-[#181c14] p-0 hover:-translate-y-[10px] transition-all"
              >
                <Image
                  src={item?.image}
                  alt={item?.title}
                  width={400}
                  height={400}
                  className="rounded-t-lg object-contain"
                />
                <CardDescription className="text-black dark:text-white p-3 flex flex-col gap-1">
                  <h3 className="text-lg font-semibold">{item?.title}</h3>
                  <p className="text-md leading-5 text-[#5e5c5c] dark:text-[#cac7c7] font-semibold">
                    {item?.description}
                  </p>
                  <p className="text-base font-medium italic">
                    {item?.technologies.join(" + ")}
                  </p>
                  <div className="flex items-center gap-5">
                    <a
                      href={item?.github}
                      className="flex items-center gap-[5px] text-md font-semibold"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={20} />
                      GitHub
                    </a>

                    <a
                      href={item?.link}
                      className="flex items-center gap-[5px] text-md font-semibold"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Link size={20} />
                      Live Link
                    </a>
                  </div>
                </CardDescription>
              </Card>
            ))}
        </div>
      </div>

      {/* Mobile/Tablet */}
      <div className="xl:hidden">
        <div className="flex flex-col justify-center px-5">
          <div className="max-w-[400px] mx-auto flex flex-col items-center gap-3 text-center">
            <h3 className="text-[24px] font-semibold">
              <span className="text-muted-foreground">I enjoy creating</span>{" "}
              <br />
              user-friendly projects
            </h3>
            <p className="text-[14px]">
              I like to explore new ideas and bring them to life by building
              tools or applications that are both practical and exciting. You
              can check out some of these creations, along with others I’ve
              worked on, on my GitHub page.
            </p>

            <Button asChild className="bg-black dark:bg-white">
              <a
                href="https://github.com/amnesia2k"
                target="_blank"
                referrerPolicy="no-referrer"
              >
                View My Github
              </a>
            </Button>
          </div>

          <div className="flex justify-center items-center mt-5 pb-5">
            <div className="grid md:grid-cols-2 gap-3">
              {projects
                .sort((a, b) => b?.id - a?.id)
                .map((item) => (
                  <Card
                    key={item?.id}
                    className="rounded-lg shadow-md dark:shadow-[#181c14] p-0 hover:-translate-y-[10px] transition-all"
                  >
                    <Image
                      src={item?.image}
                      alt={item?.title}
                      width={400}
                      height={400}
                      className="rounded-t-lg object-contain"
                    />
                    <CardDescription className="text-black dark:text-white p-3 flex flex-col gap-1">
                      <h3 className="text-lg font-semibold">{item?.title}</h3>
                      <p className="text-md leading-5 text-[#5e5c5c] dark:text-[#cac7c7] font-semibold">
                        {item?.description}
                      </p>
                      <p className="text-base font-medium italic">
                        {item?.technologies.join(" + ")}
                      </p>
                      <div className="flex items-center gap-5">
                        <a
                          href={item?.github}
                          className="flex items-center gap-[5px] text-md font-semibold"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github size={20} />
                          GitHub
                        </a>

                        <a
                          href={item?.link}
                          className="flex items-center gap-[5px] text-md font-semibold"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Link size={20} />
                          Live Link
                        </a>
                      </div>
                    </CardDescription>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// import { Button } from "@/components/ui/button";
// import { Card, CardDescription } from "@/components/ui/card";
// import { Github, Link } from "lucide-react";
// import Image from "next/image";
// import { cache } from "react";

// const getProjects = cache(async () => {
//   const baseUrl =
//     process.env.NODE_ENV === "production"
//       ? `https://${process.env.URL}` // replace with your Netlify URL
//       : process.env.NEXT_PUBLIC_BASE_URL; // Next.js base URL for local dev

//   const res = await fetch(`${baseUrl}/api/projects`);
//   if (!res.ok) throw new Error("Failed to fetch projects");
//   // console.log(res);
//   return res.json();
// });

// export default async function ProjectsPage() {
//   const projects = await getProjects();
//   console.log(projects);

//   return (
//     <>
//       {/* Desktop */}
//       <div className="hidden xl:flex items-center justify-center gap-10">
//         <div className="flex flex-col h-screen justify-center gap-5 w-[500px]">
//           <div>
//             <h1 className="text-5xl leading-tight font-semibold">
//               <span className="text-muted-foreground">I enjoy creating</span>{" "}
//               <br />
//               user-friendly projects
//             </h1>
//           </div>

//           <p>
//             I like to explore new ideas and bring them to life by building tools
//             or applications that are both practical and exciting. You can check
//             out some of these creations, along with others I’ve worked on, on my
//             GitHub page.
//           </p>

//           <Button asChild className="w-[40%] bg-black dark:bg-white">
//             <a
//               href="https://github.com/amnesia2k"
//               target="_blank"
//               referrerPolicy="no-referrer"
//             >
//               View My Github
//             </a>
//           </Button>
//         </div>

//         <div className="px-5 overflow-y-scroll h-[500px] w-[450px] flex flex-col gap-10">
//           {projects
//             .sort((a, b) => b?.id - a?.id)
//             .map((item) => (
//               <Card
//                 key={item?.id}
//                 className="rounded-lg shadow-md dark:shadow-[#181c14] p-0 hover:-translate-y-[10px] transition-all"
//               >
//                 <Image
//                   src={item?.image}
//                   alt={item?.title}
//                   width={400}
//                   height={400}
//                   className="rounded-t-lg object-contain"
//                 />
//                 <CardDescription className="text-black dark:text-white p-3 flex flex-col gap-1">
//                   <h3 className="text-lg font-semibold">{item?.title}</h3>
//                   <p className="text-md leading-5 text-[#5e5c5c] dark:text-[#cac7c7] font-semibold">
//                     {item?.description}
//                   </p>
//                   <p className="text-base font-medium italic">
//                     {item?.technologies.join(" + ")}
//                   </p>
//                   <div className="flex items-center gap-5">
//                     <a
//                       href={item?.github}
//                       className="flex items-center gap-[5px] text-md font-semibold"
//                       target="_blank"
//                       rel="noreferrer"
//                     >
//                       <Github size={20} />
//                       GitHub
//                     </a>

//                     <a
//                       href={item?.link}
//                       className="flex items-center gap-[5px] text-md font-semibold"
//                       target="_blank"
//                       rel="noreferrer"
//                     >
//                       <Link size={20} />
//                       Live Link
//                     </a>
//                   </div>
//                 </CardDescription>
//               </Card>
//             ))}
//           {/* {projectData.map((project, index) => (
//           <Card
//             key={index}
//             className="rounded-lg shadow-lg dark:shadow-[#181c14] border-none hover:-translate-y-[10px] transition-all"
//           >
//             <LazyLoadImage
//               src={urlFor(project?.image)}
//               className="rounded-t-xl"
//               alt=""
//               effect="blur"
//             />
//             <CardDescription className="text-black dark:text-white p-5 flex flex-col gap-[10px]">
//               <h3 className="text-2xl font-bold">{project.title}</h3>
//               <p className="text-md leading-5 text-[#5e5c5c] dark:text-[#cac7c7] font-semibold">
//                 {project.description}
//               </p>
//               <p className="text-lg font-bold">{project.technologies}</p>
//               <div className="flex items-center gap-5">
//                 <div className="flex items-center gap-[5px]">
//                   <img
//                     src="https://cdn.jsdelivr.net/npm/simple-icons@v6/icons/github.svg"
//                     className="grayscale dark:filter dark:invert w-[20px] h-[20px]"
//                     alt=""
//                   />
//                   <a
//                     href={project.githubUrl}
//                     className="text-md font-semibold"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     GitHub
//                   </a>
//                 </div>

//                 <div className="flex items-center gap-[5px]">
//                   <img
//                     src={link}
//                     className="grayscale dark:filter dark:invert w-[20px] h-[20px]"
//                     alt=""
//                   />
//                   <a
//                     href={project.projectUrl}
//                     className="text-md font-semibold"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     Project
//                   </a>
//                 </div>
//               </div>
//             </CardDescription>
//           </Card>
//         ))} */}
//         </div>
//       </div>

//       {/* Mobile/Tablet */}
//       <div className="xl:hidden">
//         <div className="flex flex-col justify-center px-5">
//           <div className="max-w-[400px] mx-auto flex flex-col items-center gap-3 text-center">
//             <h3 className="text-[24px] font-semibold">
//               <span className="text-muted-foreground">I enjoy creating</span>{" "}
//               <br />
//               user-friendly projects
//             </h3>
//             <p className="text-[14px]">
//               I like to explore new ideas and bring them to life by building
//               tools or applications that are both practical and exciting. You
//               can check out some of these creations, along with others I’ve
//               worked on, on my GitHub page.
//             </p>

//             <Button asChild className="bg-black dark:bg-white">
//               <a
//                 href="https://github.com/amnesia2k"
//                 target="_blank"
//                 referrerPolicy="no-referrer"
//               >
//                 View My Github
//               </a>
//             </Button>
//           </div>

//           <div className="flex justify-center items-center mt-5 pb-5">
//             <div className="grid md:grid-cols-2 gap-3">
//               {projects
//                 .sort((a, b) => b?.id - a?.id)
//                 .map((item) => (
//                   <Card
//                     key={item?.id}
//                     className="rounded-lg shadow-md dark:shadow-[#181c14] p-0 hover:-translate-y-[10px] transition-all"
//                   >
//                     <Image
//                       src={item?.image}
//                       alt={item?.title}
//                       width={400}
//                       height={400}
//                       className="rounded-t-lg object-contain"
//                     />
//                     <CardDescription className="text-black dark:text-white p-3 flex flex-col gap-1">
//                       <h3 className="text-lg font-semibold">{item?.title}</h3>
//                       <p className="text-md leading-5 text-[#5e5c5c] dark:text-[#cac7c7] font-semibold">
//                         {item?.description}
//                       </p>
//                       <p className="text-base font-medium italic">
//                         {item?.technologies.join(" + ")}
//                       </p>
//                       <div className="flex items-center gap-5">
//                         <a
//                           href={item?.github}
//                           className="flex items-center gap-[5px] text-md font-semibold"
//                           target="_blank"
//                           rel="noreferrer"
//                         >
//                           <Github size={20} />
//                           GitHub
//                         </a>

//                         <a
//                           href={item?.link}
//                           className="flex items-center gap-[5px] text-md font-semibold"
//                           target="_blank"
//                           rel="noreferrer"
//                         >
//                           <Link size={20} />
//                           Live Link
//                         </a>
//                       </div>
//                     </CardDescription>
//                   </Card>
//                 ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
