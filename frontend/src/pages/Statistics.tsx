import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Wallet, LogOut, User, BarChart3, Receipt, PieChart, TrendingUp, Loader2, ArrowLeft } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

interface CategoryStat {
  category: string;
  total: number;
}

const Statistics = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<CategoryStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/expenses/stats/categories');
      setStats(response.data);
      setError('');
    } catch (err: any) {
      setError('Failed to fetch statistics');
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const getRandomColor = (index: number) => {
    const colors = [
      '#3B82F6', // indigo
      '#10B981', // green
      '#F59E0B', // amber
      '#EF4444', // red
      '#8B5CF6', // purple
      '#EC4899', // pink
      '#06B6D4', // cyan
      '#F97316', // orange
    ];
    return colors[index % colors.length];
  };

  const chartData = {
    labels: stats.map((stat) => stat.category),
    datasets: [
      {
        label: 'Expenses by Category',
        data: stats.map((stat) => stat.total),
        backgroundColor: stats.map((_, index) => getRandomColor(index)),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const totalExpenses = stats.reduce((sum, stat) => sum + stat.total, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center gap-2">
                <Wallet className="w-6 h-6 text-indigo-600" />
                <h1 className="text-xl font-bold text-gray-800">Expense Tracker</h1>
              </div>
              <div className="flex space-x-1">
                <Link
                  to="/dashboard"
                  className="text-gray-600 hover:bg-gray-50 px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors"
                >
                  <Receipt className="w-4 h-4" />
                  Expenses
                </Link>
                <Link
                  to="/statistics"
                  className="text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  Statistics
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>{user?.email}</span>
              </div>
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2 font-medium shadow-sm hover:shadow-md"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <PieChart className="w-7 h-7 text-indigo-600" />
          <h2 className="text-2xl font-bold text-gray-800">Expense Statistics</h2>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="inline-block w-8 h-8 animate-spin text-indigo-600" />
            <p className="mt-4 text-gray-600">Loading statistics...</p>
          </div>
        ) : stats.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-100">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <TrendingUp className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg font-medium">No expenses yet</p>
            <p className="text-gray-400 text-sm mt-1 mb-4">Add some expenses to see statistics!</p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center gap-2 mb-6">
                <PieChart className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-800">Expense Distribution</h3>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64">
                  <Pie data={chartData} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-800">Category Breakdown</h3>
              </div>
              <div className="space-y-4">
                <div className="mb-4 p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <span className="text-lg">₹</span>
                    Total Expenses
                  </div>
                  <div className="text-3xl font-bold text-gray-800 flex items-center gap-1">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                    }).format(totalExpenses)}
                  </div>
                </div>
                <div className="space-y-2">
                  {stats.map((stat, index) => {
                    const percentage = ((stat.total / totalExpenses) * 100).toFixed(1);
                    return (
                      <div key={stat.category} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-5 h-5 rounded-full shadow-sm"
                            style={{ backgroundColor: getRandomColor(index) }}
                          ></div>
                          <span className="font-medium text-gray-800">{stat.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">
                            {new Intl.NumberFormat('en-IN', {
                              style: 'currency',
                              currency: 'INR',
                            }).format(stat.total)}
                          </div>
                          <div className="text-sm text-gray-500 font-medium">{percentage}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Statistics;

