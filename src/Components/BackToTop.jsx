
const BackToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#10264B] text-2xl font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFC51B] hover:text-[#10264B]"
    >
      ↑
    </button>
  )
}

export default BackToTop
