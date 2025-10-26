import { useState, useEffect } from "react";
import { Heart, Calendar, CreditCard, Users, Shield, Target, CheckCircle, Info, Star, ArrowRight, Gift, Pause, Play, X, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Subscription {
  id: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'annually';
  status: 'active' | 'paused' | 'cancelled';
  donor_display_name: string;
  next_payment_date: string;
  total_donated: number;
  annual_amount: number;
  created_at: string;
}

const MonthlyGiving = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [frequency, setFrequency] = useState<'monthly' | 'quarterly' | 'annually'>('monthly');
  const [donorInfo, setDonorInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    isAnonymous: false,
    sendUpdates: true
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'mobile-money' | 'bank-transfer'>('card');
  const [dedication, setDedication] = useState({
    type: 'none' as 'none' | 'honor' | 'memory',
    name: '',
    message: ''
  });

  const monthlyAmounts = [10, 25, 50, 100, 250, 500];
  const quarterlyAmounts = [30, 75, 150, 300, 750, 1500];
  const annualAmounts = [120, 300, 600, 1200, 3000, 6000];

  const getAmountsForFrequency = () => {
    switch (frequency) {
      case 'quarterly':
        return quarterlyAmounts;
      case 'annually':
        return annualAmounts;
      default:
        return monthlyAmounts;
    }
  };

  const getCurrentAmount = () => {
    return selectedAmount || (customAmount ? parseInt(customAmount) : 0);
  };

  const getAnnualTotal = () => {
    const amount = getCurrentAmount();
    switch (frequency) {
      case 'quarterly':
        return amount * 4;
      case 'annually':
        return amount;
      default:
        return amount * 12;
    }
  };

  const impactItems = [
    {
      amount: 10,
      impact: "Provides educational materials for 2 patients monthly",
      icon: "📚",
      annual: "Supports 24 patients annually with resources"
    },
    {
      amount: 25,
      impact: "Funds counseling support for 1 patient monthly",
      icon: "💬",
      annual: "Provides 12 counseling sessions per year"
    },
    {
      amount: 50,
      impact: "Supports transportation for 5 treatment visits monthly",
      icon: "🚗",
      annual: "Covers 60 treatment visits annually"
    },
    {
      amount: 100,
      impact: "Provides nutritional support for a family monthly",
      icon: "🍎",
      annual: "Sustains a family's nutrition for an entire year"
    }
  ];

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const { getUserSubscriptions } = await import('@/lib/donations');
      const data = await getUserSubscriptions();
      setSubscriptions(data);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSubscription = async () => {
    if (getCurrentAmount() === 0) return;
    
    if (!donorInfo.isAnonymous && (!donorInfo.firstName || !donorInfo.email)) {
      alert('Please fill in required donor information');
      return;
    }
    try {
      const { createSubscription } = await import('@/lib/donations');
      
      const subscriptionData = {
        amount: getCurrentAmount(),
        frequency,
        payment_method: paymentMethod,
        donor_first_name: donorInfo.firstName,
        donor_last_name: donorInfo.lastName,
        donor_email: donorInfo.email,
        donor_phone: donorInfo.phone,
        is_anonymous: donorInfo.isAnonymous,
        send_updates: donorInfo.sendUpdates,
        dedication_type: dedication.type,
        dedication_name: dedication.name,
        dedication_message: dedication.message
      };

      const newSubscription = await createSubscription(subscriptionData);
      setSubscriptions([newSubscription, ...subscriptions]);
      
      // Reset form
      setSelectedAmount(null);
      setCustomAmount('');
      setDonorInfo({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        isAnonymous: false,
        sendUpdates: true
      });
      
      alert('Monthly giving subscription created successfully!');
    } catch (error) {
      console.error('Error creating subscription:', error);
      alert('Failed to create subscription. Please try again.');
    }
  };

  const handleSubscriptionAction = async (subscriptionId: string, action: 'pause' | 'resume' | 'cancel') => {
    try {
      const { pauseSubscription, resumeSubscription, cancelSubscription } = await import('@/lib/donations');
      
      let result;
      switch (action) {
        case 'pause':
          result = await pauseSubscription(subscriptionId);
          break;
        case 'resume':
          result = await resumeSubscription(subscriptionId);
          break;
        case 'cancel':
          result = await cancelSubscription(subscriptionId);
          break;
      }
      
      fetchSubscriptions(); // Refresh the list
      alert(`Subscription ${action}ed successfully!`);
    } catch (error) {
      console.error(`Error ${action}ing subscription:`, error);
      alert(`Failed to ${action} subscription. Please try again.`);
    }
  };

  const getImpactForAmount = (amount: number) => {
    const impact = impactItems.find(item => item.amount <= amount);
    return impact || impactItems[0];
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-50 to-primary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Monthly <span className="text-accent-500">Giving</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Join our community of monthly donors and provide sustained support to cancer patients across Ghana. 
              Your recurring donation creates lasting impact and helps us plan for the future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                Predictable support for patients
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Easy to modify or cancel anytime
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* My Subscriptions Section */}
      {subscriptions.length > 0 && (
        <section className="py-16 lg:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">My Monthly Giving</h2>
              <p className="text-xl text-slate-600">Manage your recurring donations</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subscriptions.map((subscription) => (
                <Card key={subscription.id} className="relative">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">
                          GH₵{subscription.amount}/{subscription.frequency}
                        </CardTitle>
                        <CardDescription>
                          Annual: GH₵{subscription.annual_amount}
                        </CardDescription>
                      </div>
                      <Badge 
                        variant={subscription.status === 'active' ? 'default' : 
                                subscription.status === 'paused' ? 'secondary' : 'destructive'}
                      >
                        {subscription.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Total donated:</span>
                        <span className="font-semibold">GH₵{subscription.total_donated}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Next payment:</span>
                        <span>{new Date(subscription.next_payment_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Started:</span>
                        <span>{new Date(subscription.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="flex gap-2">
                      {subscription.status === 'active' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSubscriptionAction(subscription.id, 'pause')}
                        >
                          <Pause className="w-4 h-4 mr-1" />
                          Pause
                        </Button>
                      )}
                      {subscription.status === 'paused' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSubscriptionAction(subscription.id, 'resume')}
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Resume
                        </Button>
                      )}
                      {subscription.status !== 'cancelled' && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleSubscriptionAction(subscription.id, 'cancel')}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Create New Subscription */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              {subscriptions.length > 0 ? 'Start Another' : 'Start Your'} Monthly Giving
            </h2>
            <p className="text-xl text-slate-600">
              Choose your amount and frequency to begin making a sustained impact.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Subscription Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Set Up Monthly Giving</CardTitle>
                  <CardDescription>
                    Create a recurring donation to provide ongoing support for cancer patients in Ghana.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Frequency Selection */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Donation Frequency</Label>
                    <RadioGroup value={frequency} onValueChange={(value) => {
                      setFrequency(value as any);
                      setSelectedAmount(null);
                      setCustomAmount('');
                    }}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="monthly" id="monthly" />
                        <Label htmlFor="monthly">Monthly - Most popular</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="quarterly" id="quarterly" />
                        <Label htmlFor="quarterly">Quarterly - Every 3 months</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="annually" id="annually" />
                        <Label htmlFor="annually">Annually - Once per year</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Amount Selection */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">
                      {frequency === 'monthly' ? 'Monthly' : frequency === 'quarterly' ? 'Quarterly' : 'Annual'} Amount
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {getAmountsForFrequency().map((amount) => (
                        <Button
                          key={amount}
                          variant={selectedAmount === amount ? "default" : "outline"}
                          className="h-16 flex-col"
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount('');
                          }}
                        >
                          <span className="text-lg font-bold">GH₵{amount}</span>
                          <span className="text-xs text-muted-foreground">
                            per {frequency === 'monthly' ? 'month' : frequency === 'quarterly' ? 'quarter' : 'year'}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <Label htmlFor="custom-amount" className="text-base font-semibold">
                      Custom Amount (GH₵)
                    </Label>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(null);
                      }}
                      className="mt-2"
                    />
                  </div>

                  {/* Dedication Options */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Dedication (Optional)</Label>
                    <RadioGroup
                      value={dedication.type}
                      onValueChange={(value) => setDedication(prev => ({ ...prev, type: value as any }))}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="none" id="none" />
                        <Label htmlFor="none">No dedication</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="honor" id="honor" />
                        <Label htmlFor="honor">In honor of someone</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="memory" id="memory" />
                        <Label htmlFor="memory">In memory of someone</Label>
                      </div>
                    </RadioGroup>

                    {dedication.type !== 'none' && (
                      <div className="mt-4 space-y-4">
                        <Input
                          placeholder="Person's name"
                          value={dedication.name}
                          onChange={(e) => setDedication(prev => ({ ...prev, name: e.target.value }))}
                        />
                        <Input
                          placeholder="Optional message"
                          value={dedication.message}
                          onChange={(e) => setDedication(prev => ({ ...prev, message: e.target.value }))}
                        />
                      </div>
                    )}
                  </div>

                  {/* Donor Information */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Donor Information</Label>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="anonymous"
                          checked={donorInfo.isAnonymous}
                          onCheckedChange={(checked) => 
                            setDonorInfo(prev => ({ ...prev, isAnonymous: checked as boolean }))
                          }
                        />
                        <Label htmlFor="anonymous">Make this donation anonymous</Label>
                      </div>

                      {!donorInfo.isAnonymous && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              value={donorInfo.firstName}
                              onChange={(e) => setDonorInfo(prev => ({ ...prev, firstName: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              value={donorInfo.lastName}
                              onChange={(e) => setDonorInfo(prev => ({ ...prev, lastName: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              type="email"
                              value={donorInfo.email}
                              onChange={(e) => setDonorInfo(prev => ({ ...prev, email: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone (Optional)</Label>
                            <Input
                              id="phone"
                              value={donorInfo.phone}
                              onChange={(e) => setDonorInfo(prev => ({ ...prev, phone: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="updates"
                          checked={donorInfo.sendUpdates}
                          onCheckedChange={(checked) => 
                            setDonorInfo(prev => ({ ...prev, sendUpdates: checked as boolean }))
                          }
                        />
                        <Label htmlFor="updates">Send me quarterly impact reports</Label>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Payment Method</Label>
                    <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as any)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card">Credit/Debit Card</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="mobile-money" id="mobile-money" />
                        <Label htmlFor="mobile-money">Mobile Money (MTN, Vodafone, AirtelTigo)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                        <Label htmlFor="bank-transfer">Bank Transfer</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Start Subscription Button */}
                  <Button 
                    size="lg" 
                    className="w-full h-14 text-lg"
                    disabled={getCurrentAmount() === 0}
                    onClick={handleCreateSubscription}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Start Monthly Giving - GH₵{getCurrentAmount()}/{frequency}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 inline mr-2" />
                    Secure processing • Cancel or modify anytime • Tax-deductible receipts
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Subscription Summary & Benefits */}
            <div className="space-y-6">
              {/* Subscription Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Subscription Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Frequency:</span>
                      <span className="font-semibold capitalize">{frequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-semibold">
                        GH₵{getCurrentAmount()}/{frequency === 'monthly' ? 'month' : frequency === 'quarterly' ? 'quarter' : 'year'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Annual total:</span>
                      <span>GH₵{getAnnualTotal()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Next payment:</span>
                      <span>GH₵{getCurrentAmount()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Impact Preview */}
              {getCurrentAmount() > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Your Annual Impact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const impact = getImpactForAmount(getCurrentAmount());
                      return (
                        <div className="text-center">
                          <div className="text-3xl mb-2">{impact.icon}</div>
                          <p className="text-sm text-muted-foreground">
                            {impact.annual}
                          </p>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              )}

              {/* Monthly Giving Benefits */}
              <Card className="border-accent-200 bg-accent-50">
                <CardHeader>
                  <CardTitle className="text-lg text-accent-700">Monthly Giving Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Sustained support for ongoing programs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Quarterly impact reports</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Easy to modify or cancel anytime</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Greater long-term impact</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Automatic tax-deductible receipts</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Monthly Giving Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Why Monthly Giving Matters
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Target className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Predictable Support</h3>
                    <p className="text-slate-600">
                      Monthly donations allow us to plan ahead and provide consistent support to patients throughout their cancer journey.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Users className="w-6 h-6 text-secondary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Greater Impact</h3>
                    <p className="text-slate-600">
                      Recurring donations have a compounding effect, allowing us to serve more patients and families over time.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Heart className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Convenient Giving</h3>
                    <p className="text-slate-600">
                      Set it once and make a difference every month. You can modify or cancel your subscription anytime.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:mt-0">
              <img
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Monthly giving impact"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Monthly Donor Impact
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See how our monthly donors are making a sustained difference in the lives of cancer patients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">450+</div>
              <div className="text-lg font-semibold text-slate-800 mb-1">Monthly Donors</div>
              <div className="text-slate-600">Providing sustained support</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary-600 mb-2">GH₵85,000</div>
              <div className="text-lg font-semibold text-slate-800 mb-1">Monthly Donations</div>
              <div className="text-slate-600">Recurring support each month</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-600 mb-2">1,200+</div>
              <div className="text-lg font-semibold text-slate-800 mb-1">Patients Supported</div>
              <div className="text-slate-600">Through monthly giving programs</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Monthly Giving FAQ
            </h2>
            <p className="text-xl text-slate-600">
              Common questions about our monthly giving program.
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">How do I modify or cancel my monthly donation?</h3>
                <p className="text-slate-600">
                  You can easily modify your donation amount, frequency, or cancel your subscription at any time through your donor dashboard or by contacting us. There are no penalties or fees for changes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">When will my card be charged?</h3>
                <p className="text-slate-600">
                  Your first donation will be processed immediately upon setup. Subsequent donations will be charged on the same date each month (or quarter/year) based on your chosen frequency.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Will I receive tax-deductible receipts?</h3>
                <p className="text-slate-600">
                  Yes, you'll receive an automatic tax-deductible receipt for each donation via email. We also provide an annual summary statement for your tax records.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">How will I know my donation is making an impact?</h3>
                <p className="text-slate-600">
                  Monthly donors receive quarterly impact reports showing exactly how their donations are being used to support cancer patients and families in Ghana.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">What if my payment fails?</h3>
                <p className="text-slate-600">
                  If a payment fails, we'll notify you immediately and attempt to process it again in 3 days. You can update your payment method anytime to ensure uninterrupted support.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MonthlyGiving;