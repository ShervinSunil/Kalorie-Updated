import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react';
import { storage, CustomMeal, FoodEntry } from '@/lib/storage';
import { commonFoods } from '@/lib/commonFoods';
import { toast } from 'sonner';

const CreateMeal = () => {
  const navigate = useNavigate();
  const [mealName, setMealName] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<FoodEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFoods = commonFoods.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddFood = (food: typeof commonFoods[0]) => {
    const foodEntry: FoodEntry = {
      id: `${Date.now()}-${Math.random()}`,
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      timestamp: Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    setSelectedFoods(prev => [...prev, foodEntry]);
    toast.success(`Added ${food.name} to meal`);
  };

  const handleRemoveFood = (id: string) => {
    setSelectedFoods(prev => prev.filter(food => food.id !== id));
  };

  const handleSaveMeal = () => {
    if (!mealName.trim()) {
      toast.error('Please enter a meal name');
      return;
    }

    if (selectedFoods.length === 0) {
      toast.error('Please add at least one food item');
      return;
    }

    const totalCalories = selectedFoods.reduce((sum, food) => sum + food.calories, 0);
    const totalProtein = selectedFoods.reduce((sum, food) => sum + food.protein, 0);
    const totalCarbs = selectedFoods.reduce((sum, food) => sum + food.carbs, 0);
    const totalFat = selectedFoods.reduce((sum, food) => sum + food.fat, 0);

    const meal: CustomMeal = {
      id: Date.now().toString(),
      name: mealName,
      foods: selectedFoods,
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat
    };

    storage.addMeal(meal);
    toast.success('Meal saved successfully!');
    navigate('/meals');
  };

  const totalCalories = selectedFoods.reduce((sum, food) => sum + food.calories, 0);
  const totalProtein = selectedFoods.reduce((sum, food) => sum + food.protein, 0);
  const totalCarbs = selectedFoods.reduce((sum, food) => sum + food.carbs, 0);
  const totalFat = selectedFoods.reduce((sum, food) => sum + food.fat, 0);

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/meals')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
              Create Custom Meal
            </h1>
            <p className="text-muted-foreground">Build your meal from individual foods</p>
          </div>
        </div>

        {/* Meal Name */}
        <Card className="shadow-custom-md">
          <CardHeader>
            <CardTitle>Meal Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="meal-name">Meal Name *</Label>
              <Input
                id="meal-name"
                placeholder="e.g., Breakfast Bowl, Post-Workout Meal"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
              />
            </div>

            {/* Totals */}
            {selectedFoods.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                    {totalCalories}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Calories</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{totalProtein}g</div>
                  <div className="text-sm text-muted-foreground">Protein</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">{totalCarbs}g</div>
                  <div className="text-sm text-muted-foreground">Carbs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{totalFat}g</div>
                  <div className="text-sm text-muted-foreground">Fat</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Selected Foods */}
        {selectedFoods.length > 0 && (
          <Card className="shadow-custom-md">
            <CardHeader>
              <CardTitle>Selected Foods ({selectedFoods.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {selectedFoods.map(food => (
                <div
                  key={food.id}
                  className="flex justify-between items-center p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <div className="font-medium">{food.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {food.calories} cal | P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveFood(food.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Add Foods */}
        <Card className="shadow-custom-md">
          <CardHeader>
            <CardTitle>Add Foods</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Search foods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredFoods.map(food => (
                <div
                  key={food.id}
                  className="flex justify-between items-center p-3 rounded-lg border hover:bg-muted/50 transition-smooth"
                >
                  <div>
                    <div className="font-medium">{food.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {food.calories} cal | {food.servingSize}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleAddFood(food)}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button
          onClick={handleSaveMeal}
          className="w-full gradient-primary"
          size="lg"
        >
          <Save className="h-5 w-5 mr-2" />
          Save Meal
        </Button>
      </div>
    </div>
  );
};

export default CreateMeal;
