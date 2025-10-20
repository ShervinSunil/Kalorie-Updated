import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Target, TrendingUp, MessageCircle, UtensilsCrossed, Settings } from 'lucide-react';
import { storage, UserProfile, FoodEntry } from '@/lib/storage';
import MacrosPieChart from '@/components/MacrosPieChart';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [todaysLog, setTodaysLog] = useState<FoodEntry[]>([]);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const userProfile = storage.getProfile();
    if (!userProfile || !userProfile.onboarded) {
      navigate('/');
      return;
    }
    setProfile(userProfile);
    setTodaysLog(storage.getTodaysFoodLog());

    // Set greeting based on time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, [navigate]);

  if (!profile) return null;

  const totalCalories = todaysLog.reduce((sum, entry) => sum + entry.calories, 0);
  const totalProtein = todaysLog.reduce((sum, entry) => sum + entry.protein, 0);
  const totalCarbs = todaysLog.reduce((sum, entry) => sum + entry.carbs, 0);
  const totalFat = todaysLog.reduce((sum, entry) => sum + entry.fat, 0);

  const remainingCalories = profile.targetCalories - totalCalories;
  const caloriesProgress = (totalCalories / profile.targetCalories) * 100;

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent animate-fade-in">
              {greeting}!
            </h1>
            <p className="text-muted-foreground mt-1">Track your nutrition journey</p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/settings')}
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>

        {/* Main Stats Card */}
        <Card className="gradient-card shadow-custom-lg animate-scale-in">
          <CardHeader>
            <CardTitle>Today's Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Calories Progress */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <div className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
                    {totalCalories}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    / {profile.targetCalories} cal
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold text-muted-foreground">
                    {remainingCalories > 0 ? remainingCalories : 0}
                  </div>
                  <div className="text-sm text-muted-foreground">remaining</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full transition-smooth ${
                    caloriesProgress > 100 ? 'bg-destructive' : 'gradient-primary'
                  }`}
                  style={{ width: `${Math.min(caloriesProgress, 100)}%` }}
                />
              </div>
            </div>

            {/* Macro Summary */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{totalProtein}g</div>
                <div className="text-sm text-muted-foreground">Protein</div>
                <div className="text-xs text-muted-foreground">/ {profile.targetProtein}g</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">{totalCarbs}g</div>
                <div className="text-sm text-muted-foreground">Carbs</div>
                <div className="text-xs text-muted-foreground">/ {profile.targetCarbs}g</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{totalFat}g</div>
                <div className="text-sm text-muted-foreground">Fat</div>
                <div className="text-xs text-muted-foreground">/ {profile.targetFat}g</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            onClick={() => navigate('/log-food')}
            className="h-24 gradient-primary shadow-custom-md hover:scale-105 transition-smooth"
          >
            <div className="flex flex-col items-center gap-2">
              <Plus className="h-6 w-6" />
              <span>Log Food</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate('/goals')}
            variant="outline"
            className="h-24 shadow-custom-sm hover:scale-105 transition-smooth"
          >
            <div className="flex flex-col items-center gap-2">
              <Target className="h-6 w-6" />
              <span>View Goals</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate('/meals')}
            variant="outline"
            className="h-24 shadow-custom-sm hover:scale-105 transition-smooth"
          >
            <div className="flex flex-col items-center gap-2">
              <UtensilsCrossed className="h-6 w-6" />
              <span>Meal Plans</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate('/chat')}
            variant="outline"
            className="h-24 shadow-custom-sm hover:scale-105 transition-smooth"
          >
            <div className="flex flex-col items-center gap-2">
              <MessageCircle className="h-6 w-6" />
              <span>Motivational Chat</span>
            </div>
          </Button>
        </div>

        {/* Macros Chart */}
        <MacrosPieChart
          data={{
            protein: totalProtein,
            proteinTarget: profile.targetProtein,
            carbs: totalCarbs,
            carbsTarget: profile.targetCarbs,
            fat: totalFat,
            fatTarget: profile.targetFat
          }}
        />

        {/* Recent Food Log */}
        {todaysLog.length > 0 && (
          <Card className="shadow-custom-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Today's Food Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {todaysLog.slice(0, 5).map((entry) => (
                  <div
                    key={entry.id}
                    className="flex justify-between items-center p-3 rounded-lg bg-muted/50 hover:bg-muted transition-smooth"
                  >
                    <div>
                      <div className="font-medium">{entry.name}</div>
                      <div className="text-sm text-muted-foreground">
                        P: {entry.protein}g | C: {entry.carbs}g | F: {entry.fat}g
                      </div>
                    </div>
                    <div className="text-lg font-semibold text-primary">
                      {entry.calories} cal
                    </div>
                  </div>
                ))}
              </div>
              {todaysLog.length > 5 && (
                <Button
                  variant="link"
                  className="w-full mt-4"
                  onClick={() => navigate('/log-food')}
                >
                  View all {todaysLog.length} entries
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
