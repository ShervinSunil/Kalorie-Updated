import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Plus, Search, Trash2 } from 'lucide-react';
import { storage, FoodEntry } from '@/lib/storage';
import { commonFoods, foodCategories } from '@/lib/commonFoods';
import VoiceInput from '@/components/VoiceInput';
import { toast } from 'sonner';

const LogFood = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [todaysLog, setTodaysLog] = useState<FoodEntry[]>([]);
  
  // Manual entry state
  const [manualEntry, setManualEntry] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: ''
  });

  useEffect(() => {
    setTodaysLog(storage.getTodaysFoodLog());
  }, []);

  const refreshLog = () => {
    setTodaysLog(storage.getTodaysFoodLog());
  };

  const filteredFoods = commonFoods.filter(food => {
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (food: typeof commonFoods[0]) => {
    const entry: FoodEntry = {
      id: Date.now().toString(),
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      timestamp: Date.now(),
      date: new Date().toISOString().split('T')[0]
    };

    storage.addFoodEntry(entry);
    toast.success(`Added ${food.name}!`);
    refreshLog();
  };

  const handleDeleteEntry = (id: string) => {
    storage.removeFoodEntry(id);
    toast.success('Food entry removed');
    refreshLog();
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!manualEntry.name || !manualEntry.calories) {
      toast.error('Please enter at least food name and calories');
      return;
    }

    const entry: FoodEntry = {
      id: Date.now().toString(),
      name: manualEntry.name,
      calories: parseFloat(manualEntry.calories),
      protein: parseFloat(manualEntry.protein) || 0,
      carbs: parseFloat(manualEntry.carbs) || 0,
      fat: parseFloat(manualEntry.fat) || 0,
      timestamp: Date.now(),
      date: new Date().toISOString().split('T')[0]
    };

    storage.addFoodEntry(entry);
    toast.success(`Added ${entry.name}!`);
    refreshLog();
    
    // Reset form
    setManualEntry({
      name: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: ''
    });
  };

  const handleVoiceTranscript = (text: string) => {
    toast.info(`Voice input: "${text}"`);
    // Try to parse the voice input for food logging
    // Simple parsing logic - can be enhanced
    setManualEntry(prev => ({ ...prev, name: text }));
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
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
              Log Food
            </h1>
            <p className="text-muted-foreground">Add food to your daily log</p>
          </div>
        </div>

        <Tabs defaultValue="quick" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="quick">Quick Select</TabsTrigger>
            <TabsTrigger value="manual">Manual Entry</TabsTrigger>
            <TabsTrigger value="log">Today's Log ({todaysLog.length})</TabsTrigger>
          </TabsList>

          {/* Quick Select Tab */}
          <TabsContent value="quick" className="space-y-4">
            {/* Search and Filter */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search foods..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {foodCategories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Food List */}
            <div className="space-y-2">
              {filteredFoods.map(food => (
                <Card key={food.id} className="hover:shadow-custom-md transition-smooth">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h3 className="font-semibold">{food.name}</h3>
                        <p className="text-sm text-muted-foreground">{food.servingSize}</p>
                        <div className="flex gap-4 mt-2 text-sm">
                          <span><span className="font-medium text-primary">{food.protein}g</span> protein</span>
                          <span><span className="font-medium text-secondary">{food.carbs}g</span> carbs</span>
                          <span><span className="font-medium text-accent">{food.fat}g</span> fat</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-2xl font-bold text-primary">
                          {food.calories}
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleQuickAdd(food)}
                          className="gradient-primary"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manual Entry Tab */}
          <TabsContent value="manual">
            <Card className="gradient-card shadow-custom-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Manual Food Entry
                  <VoiceInput onTranscript={handleVoiceTranscript} />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleManualSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="food-name">Food Name *</Label>
                    <Input
                      id="food-name"
                      placeholder="e.g., Grilled Chicken Salad"
                      value={manualEntry.name}
                      onChange={(e) => setManualEntry(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="calories">Calories *</Label>
                    <Input
                      id="calories"
                      type="number"
                      step="0.1"
                      placeholder="250"
                      value={manualEntry.calories}
                      onChange={(e) => setManualEntry(prev => ({ ...prev, calories: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="protein">Protein (g)</Label>
                      <Input
                        id="protein"
                        type="number"
                        step="0.1"
                        placeholder="30"
                        value={manualEntry.protein}
                        onChange={(e) => setManualEntry(prev => ({ ...prev, protein: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="carbs">Carbs (g)</Label>
                      <Input
                        id="carbs"
                        type="number"
                        step="0.1"
                        placeholder="20"
                        value={manualEntry.carbs}
                        onChange={(e) => setManualEntry(prev => ({ ...prev, carbs: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fat">Fat (g)</Label>
                      <Input
                        id="fat"
                        type="number"
                        step="0.1"
                        placeholder="10"
                        value={manualEntry.fat}
                        onChange={(e) => setManualEntry(prev => ({ ...prev, fat: e.target.value }))}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full gradient-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Add to Log
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Today's Log Tab */}
          <TabsContent value="log" className="space-y-4">
            {todaysLog.length === 0 ? (
              <Card className="gradient-card shadow-custom-lg">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Search className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No food logged today</h3>
                  <p className="text-muted-foreground text-center">
                    Start logging your meals to track your progress
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {todaysLog.map(entry => (
                  <Card key={entry.id} className="hover:shadow-custom-md transition-smooth">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <h3 className="font-semibold">{entry.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {new Date(entry.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                          <div className="flex gap-4 mt-2 text-sm">
                            <span><span className="font-medium text-primary">{entry.protein}g</span> protein</span>
                            <span><span className="font-medium text-secondary">{entry.carbs}g</span> carbs</span>
                            <span><span className="font-medium text-accent">{entry.fat}g</span> fat</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="text-2xl font-bold text-primary">
                            {entry.calories}
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteEntry(entry.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LogFood;
