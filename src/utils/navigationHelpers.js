/**
 * Smoothly scrolls to an element by ID while offsetting for the fixed top navbar.
 * Returns true if the target element exists on the current page.
 */
export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (!element) return false;

  const navOffset = window.innerWidth >= 900 ? 96 : 92;
  const targetTop = element.getBoundingClientRect().top + window.scrollY - navOffset;
  window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  return true;
}

/**
 * Scrolls to a section on the current page, or navigates to a fallback route with hash.
 */
export function navigateToSection(navigate, sectionId, fallbackRoute) {
  if (!scrollToSection(sectionId)) {
    navigate(`${fallbackRoute}#${sectionId}`);
  }
}
