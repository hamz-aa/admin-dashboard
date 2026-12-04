import User from "../models/User.js";
import OverallStat from "../models/OverallStat.js";
import Transaction from "../models/Transaction.js";

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await User.findById(id);
    res.status(200).json(data);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    // hardcoded values
    const currentMonth = "November";
    const currentYear = 2021;
    const currentDay = "2021-11-15";

    // recent transactions
    const transaction = await Transaction.find()
      .limit(50)
      .sort({ createdAt: -1 });

    // Overall Stats
    const overallStat = await OverallStat.find({ year: currentYear });

    // empty database: return a clean empty result instead of crashing
    if (overallStat.length === 0) {
      return res.status(200).json({
        totalCustomers: 0,
        yearlyTotalSoldUnits: 0,
        yearlySalesTotal: 0,
        monthlyData: [],
        salesByCategory: {},
        thisMonthStat: {},
        todayStat: {},
        transaction,
      });
    }

    const {
      totalCustomers,
      yearlyTotalSoldUnits,
      yearlySalesTotal,
      monthlyData,
      salesByCategory,
    } = overallStat[0];

    const thisMonthStat =
      overallStat[0].monthlyData.find(({ month }) => month === currentMonth) ??
      {};

    const todayStat =
      overallStat[0].dailyData.find(({ date }) => date === currentDay) ?? {};

    res.status(200).json({
      totalCustomers,
      yearlyTotalSoldUnits,
      yearlySalesTotal,
      monthlyData,
      salesByCategory,
      thisMonthStat,
      todayStat,
      transaction,
    });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
