import { useEffect } from "react";

function useInfiniteScroll(callback, loading) {
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;

      const pageHeight = document.documentElement.scrollHeight;

      if (scrollPosition >= pageHeight - 300 && !loading) {
        callback();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [callback, loading]);
}

export default useInfiniteScroll;
