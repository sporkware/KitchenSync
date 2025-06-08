'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2 } from 'lucide-react';
import { optimizePrepTime, type OptimizePrepTimeInput, type OptimizePrepTimeOutput } from '@/ai/flows/optimize-prep-time';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  orderComplexity: z.string().min(10, { message: 'Please describe the order complexity in more detail.' }),
  kitchenWorkload: z.string().min(5, { message: 'Describe the current kitchen workload.' }),
  historicalData: z.string().min(10, { message: 'Provide some historical data for similar orders.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function PrepOptimizerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizePrepTimeOutput | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setResult(null);
    try {
      const aiOutput = await optimizePrepTime(data);
      setResult(aiOutput);
      toast({
        title: 'Prep Time Optimized!',
        description: `Estimated prep time: ${aiOutput.estimatedPrepTime} minutes.`,
      });
    } catch (error) {
      console.error('Error optimizing prep time:', error);
      toast({
        title: 'Error',
        description: 'Failed to optimize prep time. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Prep Time Optimizer"
        description="Leverage AI to estimate optimal preparation times for your orders."
        action={
          <Button variant="outline" onClick={() => { reset(); setResult(null);}}>
            Clear Form
          </Button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Order Details</CardTitle>
            <CardDescription>Provide information about the order and kitchen status.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="orderComplexity">Order Complexity</Label>
                <Textarea
                  id="orderComplexity"
                  placeholder="e.g., 5 items, 2 custom subs, 1 allergy note"
                  {...register('orderComplexity')}
                  className={errors.orderComplexity ? 'border-destructive' : ''}
                  rows={3}
                />
                {errors.orderComplexity && (
                  <p className="text-sm text-destructive mt-1">{errors.orderComplexity.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="kitchenWorkload">Current Kitchen Workload</Label>
                <Input
                  id="kitchenWorkload"
                  placeholder="e.g., 3 ongoing orders, 2 chefs active"
                  {...register('kitchenWorkload')}
                  className={errors.kitchenWorkload ? 'border-destructive' : ''}
                />
                {errors.kitchenWorkload && (
                  <p className="text-sm text-destructive mt-1">{errors.kitchenWorkload.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="historicalData">Historical Data (Similar Orders)</Label>
                <Textarea
                  id="historicalData"
                  placeholder="e.g., Similar 5-item orders usually take 15-20 mins. Order #XYZ (complex) took 25 mins."
                  {...register('historicalData')}
                  className={errors.historicalData ? 'border-destructive' : ''}
                  rows={3}
                />
                {errors.historicalData && (
                  <p className="text-sm text-destructive mt-1">{errors.historicalData.message}</p>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Optimize Prep Time
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline">AI Suggestion</CardTitle>
            <CardDescription>Estimated optimal prep time and reasoning.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full space-y-2">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Calculating optimal prep time...</p>
              </div>
            )}
            {!isLoading && !result && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                 <Sparkles className="h-16 w-16 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">
                  Fill out the form and click "Optimize Prep Time" to see AI suggestions here.
                </p>
              </div>
            )}
            {result && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary">
                    Estimated Prep Time: {result.estimatedPrepTime} minutes
                  </h3>
                </div>
                <div>
                  <h4 className="font-medium">Reasoning:</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {result.reasoning}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
           <CardFooter className="text-xs text-muted-foreground">
            Note: This is an AI-generated estimate. Actual times may vary.
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
