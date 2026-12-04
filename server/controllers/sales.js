import OverallStat from "../models/OverallStat.js";

export const getSales = async (req, res) => {
  try {
    const overallStat = await OverallStat.find();

    res.status(200).json(
      overallStat[0] ?? {
        totalCustomers: 0,
        yearlyTotalSoldUnits: 0,
        yearlySalesTotal: 0,
        monthlyData: [],
        dailyData: [],
        salesByCategory: {},
      }
    );
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
