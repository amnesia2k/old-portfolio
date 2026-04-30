import React from "react";
import { Button } from "./ui/button";
import { SiGithub, SiGmail, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 px-6 py-12 dark:border-gray-800">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <h4 className="mb-4 text-xl font-semibold">Connect with Me</h4>
          <div className="flex justify-center gap-6">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-12 w-12 rounded-full bg-transparent p-0"
            >
              <a
                href="https://github.com/amnesia2k"
                target="_blank"
                rel="noreferrer"
              >
                <SiGithub className="h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-12 w-12 rounded-full bg-transparent p-0"
            >
              <a
                href="https://www.linkedin.com/in/olatilewaolatoye"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-12 w-12 rounded-full bg-transparent p-0"
            >
              <a
                href="https://x.com/@olathedev_"
                target="_blank"
                rel="noreferrer"
              >
                <SiX className="h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-12 w-12 rounded-full bg-transparent p-0"
            >
              <a
                href="mailto:tilewaolatoye17@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                <SiGmail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
        <div className="space-y-2 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Built with ❤️ by Olatilewa
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            © 2025 Olatilewa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
