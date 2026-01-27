function showLesson(index) {
  // Hide all lessons
  const lessons = document.querySelectorAll(".lesson-content");
  lessons.forEach((lesson) => lesson.classList.remove("active"));

  // Remove active class from all tabs
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => tab.classList.remove("active"));

  // Show selected lesson
  lessons[index].classList.add("active");
  tabs[index].classList.add("active");

  // Scroll to top smoothly
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
