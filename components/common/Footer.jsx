const Footer = () => {
  return (
    <footer className="text-center text-[12px] md:text-lg fixed bottom-0 mx-auto w-full py-3 px-1 border-t bg-[#ffffff] dark:bg-[#0a0a0a]">
      <h3>
        &copy;{new Date().getFullYear()} | Made with ❤️ by{" "}
        <a
          href="http://x.com/@ola_the_dev"
          target="_blank"
          rel="noopener noreferrer"
          className="italic font-bold"
        >
          Ola_the_Dev
        </a>
      </h3>
    </footer>
  );
};

export default Footer;
