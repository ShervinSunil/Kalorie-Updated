import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { storage, UserProfile } from '@/lib/storage';
import { calculateTDEE, calculateTargetCalories, calculateMacros, GoalType } from '@/lib/calculations';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const Settings = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [formData, setFormData] = useState<{
    height: string;
    weight: string;
    age: string;
    activityLevel: UserProfile['activityLevel'];
  }>({
    height: '',
    weight: '',
    age: '',
    activityLevel: 'moderate'
  });

  useEffect(() => {
    const userProfile = storage.getProfile();
    if (!userProfile) {
      navigate('/');
      return;
    }
    setProfile(userProfile);
    setFormData({
      height: userProfile.height.toString(),
      weight: userProfile.weight.toString(),
      age: userProfile.age.toString(),
      activityLevel: userProfile.activityLevel
    });
  }, [navigate]);

  if (!profile) return null;

  const handleSave = () => {
    const height = parseFloat(formData.height);
    const weight = parseFloat(formData.weight);
    const age = parseInt(formData.age);

    if (!height || !weight || !age) {
      toast.error('Please fill in all fields');
      return;
    }

    const tdee = calculateTDEE({ weight, height, age, activityLevel: formData.activityLevel });
    const targetCalories = calculateTargetCalories(tdee, profile.goal, profile.customWeeklyChange);
    const macros = calculateMacros(targetCalories, profile.goal);

    const updatedProfile: UserProfile = {
      ...profile,
      height,
      weight,
      age,
      activityLevel: formData.activityLevel,
      targetCalories,
      targetProtein: macros.protein,
      targetCarbs: macros.carbs,
      targetFat: macros.fat
    };

    storage.saveProfile(updatedProfile);
    setProfile(updatedProfile);
    toast.success('Settings saved successfully!');
  };

  const handleResetData = () => {
    storage.clearProfile();
    localStorage.clear();
    toast.success('All data cleared');
    navigate('/');
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-3xl mx-auto space-y-6">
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
              Settings
            </h1>
            <p className="text-muted-foreground">Update your profile information</p>
          </div>
        </div>

        {/* Profile Settings */}
        <Card className="gradient-card shadow-custom-lg">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                value={formData.height}
                onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
              />
            </div>

            <div className="space-y-3">
              <Label>Activity Level</Label>
              <RadioGroup
                value={formData.activityLevel}
                onValueChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value as typeof formData.activityLevel }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sedentary" id="sedentary-settings" />
                  <Label htmlFor="sedentary-settings">Sedentary (little or no exercise)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="light" id="light-settings" />
                  <Label htmlFor="light-settings">Lightly Active (1-3 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="moderate" id="moderate-settings" />
                  <Label htmlFor="moderate-settings">Moderately Active (4-5 days/week)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="active" id="active-settings" />
                  <Label htmlFor="active-settings">Very Active (daily exercise)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="very-active" id="very-active-settings" />
                  <Label htmlFor="very-active-settings">Extra Active (intense exercise 6-7 days/week)</Label>
                </div>
              </RadioGroup>
            </div>

            <Button onClick={handleSave} className="w-full gradient-primary">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Current Goals Summary */}
        <Card className="shadow-custom-md">
          <CardHeader>
            <CardTitle>Current Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                  {profile.targetCalories}
                </div>
                <div className="text-sm text-muted-foreground">Calories/day</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{profile.targetProtein}g</div>
                <div className="text-sm text-muted-foreground">Protein</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">{profile.targetCarbs}g</div>
                <div className="text-sm text-muted-foreground">Carbs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{profile.targetFat}g</div>
                <div className="text-sm text-muted-foreground">Fat</div>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full mt-4"
              onClick={() => navigate('/goals')}
            >
              Change Goals
            </Button>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive shadow-custom-md">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your profile,
                    food log, and custom meals from this device.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleResetData} className="bg-destructive">
                    Yes, delete everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
