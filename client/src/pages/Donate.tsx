import { useState } from "react";
import { Heart, CreditCard, Users, Shield, Target, Calendar, Gift, CheckCircle, Info, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Donate = () => {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('');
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
    message: '',
    notifyRecipient: false,
    recipientEmail: ''
  });

  const donationAmounts = [25, 50, 100, 250, 500, 1000];
  const monthlyAmounts = [10, 25, 50, 100, 250, 500];
  
  const impactItems = [
    {
      amount: 25,
      impact: "Provides educational materials for 5 patients",
      icon: "📚",
      monthly: "Supports 60 patients annually with resources"
    },
    {
      amount: 50,
      impact: "Funds one counseling session for a patient",
      icon: "💬",
      monthly: "Provides 12 counseling sessions per year"
    },
    {
      amount: 100,
      impact: "Supports transportation for 10 treatment visits",
      icon: "🚗",
      monthly: "Covers 120 treatment visits annually"
    },
    {
      amount: 250,
      impact: "Provides nutritional support for a family for one month",
      icon: "🍎",
      monthly: "Sustains a family's nutrition for an entire year"
    }
  ];

  const getCurrentAmount = () => {
    return selectedAmount || (customAmount ? parseInt(customAmount) : 0);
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
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 mb-6">
              Make a <span className="text-accent-500">Difference</span> Today
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Your donation helps provide critical support, resources, and hope to cancer patients and families across Ghana. Every contribution makes a meaningful impact in someone's cancer journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                100% of donations go to patient support
              </Badge>
              <Badge variant="outline" className="text-sm px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Secure & tax-deductible
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Donation Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Donation Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Make Your Donation</CardTitle>
                  <CardDescription>
                    Choose your donation type and amount to support cancer patients in Ghana.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Donation Type Selection */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Donation Type</Label>
                    <Tabs value={donationType} onValueChange={(value) => setDonationType(value as 'one-time' | 'monthly')}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="one-time" className="flex items-center gap-2">
                          <Gift className="w-4 h-4" />
                          One-time
                        </TabsTrigger>
                        <TabsTrigger value="monthly" className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Monthly
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="one-time" className="mt-6">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {donationAmounts.map((amount) => (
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
                            </Button>
                          ))}
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="monthly" className="mt-6">
                        <Alert className="mb-4">
                          <Info className="h-4 w-4" />
                          <AlertDescription>
                            Monthly donations provide sustained support and have greater long-term impact.
                          </AlertDescription>
                        </Alert>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {monthlyAmounts.map((amount) => (
                            <Button
                              key={amount}
                              variant={selectedAmount === amount ? "default" : "outline"}
                              className="h-20 flex-col"
                              onClick={() => {
                                setSelectedAmount(amount);
                                setCustomAmount('');
                              }}
                            >
                              <span className="text-lg font-bold">GH₵{amount}</span>
                              <span className="text-xs text-muted-foreground">per month</span>
                            </Button>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>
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
                        <Label htmlFor="updates">Send me updates about how my donation is making an impact</Label>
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

                  {/* Donate Button */}
                  <Button 
                    size="lg" 
                    className="w-full h-14 text-lg"
                    disabled={getCurrentAmount() === 0}
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    {donationType === 'monthly' ? 'Start Monthly Donation' : 'Donate Now'} 
                    {getCurrentAmount() > 0 && ` - GH₵${getCurrentAmount()}`}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 inline mr-2" />
                    Secure donation processing • Tax-deductible receipt provided
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Donation Summary & Impact */}
            <div className="space-y-6">
              {/* Donation Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Donation Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Type:</span>
                      <span className="font-semibold capitalize">{donationType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-semibold">
                        GH₵{getCurrentAmount()}
                        {donationType === 'monthly' && '/month'}
                      </span>
                    </div>
                    {donationType === 'monthly' && (
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Annual total:</span>
                        <span>GH₵{getCurrentAmount() * 12}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>GH₵{getCurrentAmount()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Impact Preview */}
              {getCurrentAmount() > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Your Impact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const impact = getImpactForAmount(getCurrentAmount());
                      return (
                        <div className="text-center">
                          <div className="text-3xl mb-2">{impact.icon}</div>
                          <p className="text-sm text-muted-foreground">
                            {donationType === 'monthly' ? impact.monthly : impact.impact}
                          </p>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              )}

              {/* Monthly Giving Benefits */}
              {donationType === 'monthly' && (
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
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Your Impact</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See how your donation directly helps cancer patients and families in Ghana.
            </p>
          </div>

          <Tabs defaultValue="one-time" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
              <TabsTrigger value="one-time">One-time Impact</TabsTrigger>
              <TabsTrigger value="monthly">Monthly Impact</TabsTrigger>
            </TabsList>
            
            <TabsContent value="one-time">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {impactItems.map((item, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">{item.icon}</div>
                      <div className="text-2xl font-bold text-accent-600 mb-2">GH₵{item.amount}</div>
                      <p className="text-slate-600">{item.impact}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="monthly">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {impactItems.map((item, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-200 border-accent-200">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">{item.icon}</div>
                      <div className="text-2xl font-bold text-accent-600 mb-2">
                        GH₵{item.amount}<span className="text-sm text-muted-foreground">/month</span>
                      </div>
                      <p className="text-slate-600">{item.monthly}</p>
                      <Badge variant="secondary" className="mt-2">
                        Annual: GH₵{item.amount * 12}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Impact Statistics */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">2,500+</div>
              <div className="text-lg font-semibold text-slate-800 mb-1">Patients Supported</div>
              <div className="text-slate-600">Since our founding</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary-600 mb-2">15,000+</div>
              <div className="text-lg font-semibold text-slate-800 mb-1">Resources Distributed</div>
              <div className="text-slate-600">Educational materials and support</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent-600 mb-2">200+</div>
              <div className="text-lg font-semibold text-slate-800 mb-1">Healthcare Partners</div>
              <div className="text-slate-600">Across Ghana</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Why Your Support Matters
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Community Support</h3>
                    <p className="text-slate-600">
                      Your donation helps maintain our online community platform and support groups, connecting patients across Ghana.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Target className="w-6 h-6 text-secondary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Direct Impact</h3>
                    <p className="text-slate-600">
                      100% of donations go directly to patient support services, educational resources, and community programs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Heart className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Hope & Healing</h3>
                    <p className="text-slate-600">
                      Your support provides hope to families facing cancer, offering resources and connections when they need them most.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:mt-0">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Community support and care"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donor Recognition */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Donor Recognition Levels
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We honor our donors and their commitment to supporting cancer patients in Ghana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-slate-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Supporter</h3>
                <p className="text-2xl font-bold text-slate-800 mb-2">GH₵25 - GH₵99</p>
                <p className="text-sm text-slate-600">Recognition in our newsletter</p>
              </CardContent>
            </Card>

            <Card className="text-center border-primary-200">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Advocate</h3>
                <p className="text-2xl font-bold text-primary-600 mb-2">GH₵100 - GH₵499</p>
                <p className="text-sm text-slate-600">Website recognition + newsletter</p>
              </CardContent>
            </Card>

            <Card className="text-center border-secondary-200">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Champion</h3>
                <p className="text-2xl font-bold text-secondary-600 mb-2">GH₵500 - GH₵999</p>
                <p className="text-sm text-slate-600">Annual report recognition</p>
              </CardContent>
            </Card>

            <Card className="text-center border-accent-200">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-accent-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Guardian</h3>
                <p className="text-2xl font-bold text-accent-600 mb-2">GH₵1,000+</p>
                <p className="text-sm text-slate-600">Special recognition + impact updates</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Other Ways to Support Us
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              There are many ways to make a difference in the lives of cancer patients and families.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Users className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Volunteer</h3>
                <p className="text-primary-100 mb-4">
                  Share your time and skills to support our community programs and events.
                </p>
                <Button 
                  variant="ghost" 
                  className="text-white hover:bg-white hover:bg-opacity-20 p-0"
                  onClick={() => window.location.href = '/grassroots'}
                >
                  Learn More →
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Target className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Corporate Partnership</h3>
                <p className="text-primary-100 mb-4">
                  Partner with us to make a larger impact through corporate sponsorship.
                </p>
                <Button variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20 p-0">
                  Learn More →
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Gift className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Planned Giving</h3>
                <p className="text-primary-100 mb-4">
                  Leave a lasting legacy through bequests, stocks, or other planned gifts.
                </p>
                <Button 
                  variant="ghost" 
                  className="text-white hover:bg-white hover:bg-opacity-20 p-0"
                  onClick={() => window.location.href = '/other-giving'}
                >
                  Learn More →
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Calendar className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Fundraise</h3>
                <p className="text-primary-100 mb-4">
                  Organize your own fundraising event to support cancer patients in Ghana.
                </p>
                <Button variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20 p-0">
                  Learn More →
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <CreditCard className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Workplace Giving</h3>
                <p className="text-primary-100 mb-4">
                  Set up payroll deductions or organize workplace campaigns.
                </p>
                <Button variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20 p-0">
                  Learn More →
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-6 text-white">
                <Shield className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Memorial Gifts</h3>
                <p className="text-primary-100 mb-4">
                  Honor loved ones with meaningful memorial or tribute donations.
                </p>
                <Button variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20 p-0">
                  Learn More →
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donor Testimonials */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              What Our Donors Say
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Hear from supporters who are making a difference in the lives of cancer patients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-600 font-semibold">AK</span>
                  </div>
                  <div>
                    <div className="font-semibold">Akosua Mensah</div>
                    <div className="text-sm text-slate-600">Monthly Donor</div>
                  </div>
                </div>
                <p className="text-slate-600 italic">
                  "My monthly donation helps me feel connected to the cause. Knowing that I'm providing ongoing support gives me peace of mind."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-secondary-600 font-semibold">KO</span>
                  </div>
                  <div>
                    <div className="font-semibold">Kwame Osei</div>
                    <div className="text-sm text-slate-600">Cancer Survivor</div>
                  </div>
                </div>
                <p className="text-slate-600 italic">
                  "After my own cancer journey, I donate to help others facing the same challenges. This platform was invaluable during my treatment."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-accent-600 font-semibold">EA</span>
                  </div>
                  <div>
                    <div className="font-semibold">Esi Asante</div>
                    <div className="text-sm text-slate-600">Corporate Partner</div>
                  </div>
                </div>
                <p className="text-slate-600 italic">
                  "Our company's partnership with Ghana Cancer Lifeline allows us to make a meaningful impact in our community while supporting our employees."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-600">
              Common questions about donating to Ghana Cancer Lifeline.
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Is my donation tax-deductible?</h3>
                <p className="text-slate-600">
                  Yes, Ghana Cancer Lifeline is a registered non-profit organization. You will receive a tax-deductible receipt for your donation that you can use for tax purposes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">How is my donation used?</h3>
                <p className="text-slate-600">
                  100% of your donation goes directly to patient support services, educational resources, community programs, and platform maintenance. We have no administrative fees for donations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Can I cancel my monthly donation?</h3>
                <p className="text-slate-600">
                  Absolutely. You can modify or cancel your monthly donation at any time by contacting us or logging into your donor account. There are no penalties or fees for changes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">What payment methods do you accept?</h3>
                <p className="text-slate-600">
                  We accept credit/debit cards, mobile money (MTN, Vodafone, AirtelTigo), and bank transfers. All transactions are processed securely through encrypted payment gateways.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Will I receive updates on how my donation is used?</h3>
                <p className="text-slate-600">
                  Yes, we send regular impact reports to our donors showing how their contributions are making a difference. Monthly donors receive quarterly detailed reports.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Can I make a donation in someone's honor or memory?</h3>
                <p className="text-slate-600">
                  Yes, you can dedicate your donation in honor or memory of someone special. We can also send a notification to the family if you provide their contact information.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;