import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2, UtensilsCrossed } from 'lucide-react';
import { storage, CustomMeal } from '@/lib/storage';
import { toast } from 'sonner';

const Meals = () => {
  const navigate = useNavigate();
  const [meals, setMeals] = useState<CustomMeal[]>([]);

  useEffect(() => {
    setMeals(storage.getMeals());
  }, []);

  const handleDeleteMeal = (id: string) => {
    storage.removeMeal(id);
    setMeals(storage.getMeals());
    toast.success('Meal deleted');
  };

  const handleAddMealToLog = (meal: CustomMeal) => {
    meal.foods.forEach(food => {
      const entry = {
        ...food,
        id: `${Date.now()}-${Math.random()}`,
        timestamp: Date.now(),
        date: new Date().toISOString().split('T')[0]
      };
      storage.addFoodEntry(entry);
    });
    toast.success(`Added "${meal.name}" to today's log!`);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                Meal Plans
              </h1>
              <p className="text-muted-foreground">Create and manage your custom meals</p>
            </div>
          </div>
          <Button className="gradient-primary" onClick={() => navigate('/create-meal')}>
            <Plus className="h-4 w-4 mr-2" />
            Create Meal
          </Button>
        </div>

        {/* Meals List */}
        {meals.length === 0 ? (
          <Card className="shadow-custom-md">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <UtensilsCrossed className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No custom meals yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                Create your first custom meal to save time logging your favorite dishes
              </p>
              <Button className="gradient-primary" onClick={() => navigate('/create-meal')}>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Meal
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {meals.map((meal) => (
              <Card key={meal.id} className="shadow-custom-md hover:shadow-custom-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <UtensilsCrossed className="h-5 w-5 text-primary" />
                      {meal.name}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteMeal(meal.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                        {meal.totalCalories}
                      </div>
                      <div className="text-sm text-muted-foreground">Calories</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{meal.totalProtein}g</div>
                      <div className="text-sm text-muted-foreground">Protein</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">{meal.totalCarbs}g</div>
                      <div className="text-sm text-muted-foreground">Carbs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{meal.totalFat}g</div>
                      <div className="text-sm text-muted-foreground">Fat</div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-semibold mb-2 text-sm text-muted-foreground">
                      Ingredients ({meal.foods.length})
                    </h4>
                    <div className="space-y-1">
                      {meal.foods.map((food) => (
                        <div key={food.id} className="text-sm flex justify-between">
                          <span>{food.name}</span>
                          <span className="text-muted-foreground">{food.calories} cal</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full mt-4 gradient-primary"
                    onClick={() => handleAddMealToLog(meal)}
                  >
                    Add to Today's Log
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Meals;
