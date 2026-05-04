export const fetchAnalytics = async () => {
  return {
    revenue: 12000,
    users: 542,
    sales: 320,
    chartData: [
      { name: "Jan", value: 400, sales: 240 },
      { name: "Feb", value: 800, sales: 456 },
      { name: "Mar", value: 600, sales: 380 },
      { name: "Apr", value: 1200, sales: 900 },
      { name: "May", value: 900, sales: 650 },
    ],
  }
}