import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MacrosData {
  protein: number;
  proteinTarget: number;
  carbs: number;
  carbsTarget: number;
  fat: number;
  fatTarget: number;
}

const MacrosPieChart = ({ data }: { data: MacrosData }) => {
  const totalConsumed = data.protein + data.carbs + data.fat;
  
  const proteinPercentage = totalConsumed > 0 ? (data.protein / totalConsumed) * 100 : 0;
  const carbsPercentage = totalConsumed > 0 ? (data.carbs / totalConsumed) * 100 : 0;
  const fatPercentage = totalConsumed > 0 ? (data.fat / totalConsumed) * 100 : 0;

  const proteinProgress = (data.protein / data.proteinTarget) * 100;
  const carbsProgress = (data.carbs / data.carbsTarget) * 100;
  const fatProgress = (data.fat / data.fatTarget) * 100;

  return (
    <Card className="gradient-card shadow-custom-md">
      <CardHeader>
        <CardTitle className="text-lg">Macros Breakdown</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Protein */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Protein</span>
            <span className="text-muted-foreground">{data.protein}g / {data.proteinTarget}g</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-smooth"
              style={{ width: `${Math.min(proteinProgress, 100)}%` }}
            />
          </div>
          <div className="text-xs text-muted-foreground">
            {proteinPercentage.toFixed(0)}% of today's intake
          </div>
        </div>

        {/* Carbs */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Carbs</span>
            <span className="text-muted-foreground">{data.carbs}g / {data.carbsTarget}g</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-smooth"
              style={{ width: `${Math.min(carbsProgress, 100)}%` }}
            />
          </div>
          <div className="text-xs text-muted-foreground">
            {carbsPercentage.toFixed(0)}% of today's intake
          </div>
        </div>

        {/* Fat */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Fat</span>
            <span className="text-muted-foreground">{data.fat}g / {data.fatTarget}g</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-smooth"
              style={{ width: `${Math.min(fatProgress, 100)}%` }}
            />
          </div>
          <div className="text-xs text-muted-foreground">
            {fatPercentage.toFixed(0)}% of today's intake
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MacrosPieChart;
