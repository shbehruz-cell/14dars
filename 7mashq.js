function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  
  const day = Math.abs(d2 - d1);
  return Math.ceil(day / (1000 * 60 * 60 * 24));
}

console.log(daysBetween("2025-01-01", "2025-01-10"))