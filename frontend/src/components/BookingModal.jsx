import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { CheckCircle, CreditCard, Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';

const BookingModal = ({ isOpen, onClose, bookingData, onConfirmBooking }) => {
  const [step, setStep] = useState(1); // 1: Review, 2: Payment, 3: Confirmation
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  if (!bookingData) return null;

  const { property, checkIn, checkOut, guests, total, nights } = bookingData;

  const handlePayment = (e) => {
    e.preventDefault();
    // Mock payment processing
    setStep(3);
    setTimeout(() => {
      onConfirmBooking({
        ...bookingData,
        bookingId: 'BK' + Date.now(),
        status: 'confirmed'
      });
    }, 1000);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="flex items-start space-x-4">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-24 h-24 rounded-lg object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{property.title}</h3>
          <p className="text-gray-500">{property.type}</p>
          <div className="flex items-center space-x-1 mt-1">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{property.location}</span>
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-semibold">Your trip</h4>
        
        <div className="flex justify-between items-center">
          <div>
            <div className="font-medium">Dates</div>
            <div className="text-sm text-gray-500">
              {format(checkIn, 'MMM dd')} - {format(checkOut, 'MMM dd')}
            </div>
          </div>
          <Button variant="ghost" size="sm">Edit</Button>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <div className="font-medium">Guests</div>
            <div className="text-sm text-gray-500">
              {guests} guest{guests > 1 ? 's' : ''}
            </div>
          </div>
          <Button variant="ghost" size="sm">Edit</Button>
        </div>
      </div>

      <Separator />

      <div className="space-y-3">
        <h4 className="font-semibold">Price details</h4>
        <div className="flex justify-between">
          <span>${property.price} x {nights} nights</span>
          <span>${total}</span>
        </div>
        <div className="flex justify-between">
          <span>Service fee</span>
          <span>$0</span>
        </div>
        <div className="flex justify-between">
          <span>Taxes</span>
          <span>$0</span>
        </div>
        <Separator />
        <div className="flex justify-between font-semibold text-lg">
          <span>Total (USD)</span>
          <span>${total}</span>
        </div>
      </div>

      <Button 
        onClick={() => setStep(2)}
        className="w-full bg-[#FF385C] hover:bg-[#E31C5F] text-white"
      >
        Continue to payment
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <CreditCard className="w-5 h-5 text-gray-600" />
        <h4 className="font-semibold">Pay with card</h4>
      </div>

      <form onSubmit={handlePayment} className="space-y-4">
        <div>
          <Label htmlFor="cardholderName">Cardholder name</Label>
          <Input
            id="cardholderName"
            value={paymentData.cardholderName}
            onChange={(e) => setPaymentData(prev => ({
              ...prev, 
              cardholderName: e.target.value
            }))}
            required
          />
        </div>

        <div>
          <Label htmlFor="cardNumber">Card number</Label>
          <Input
            id="cardNumber"
            placeholder="1234 5678 9012 3456"
            value={paymentData.cardNumber}
            onChange={(e) => setPaymentData(prev => ({
              ...prev, 
              cardNumber: e.target.value
            }))}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="expiryDate">Expiry date</Label>
            <Input
              id="expiryDate"
              placeholder="MM/YY"
              value={paymentData.expiryDate}
              onChange={(e) => setPaymentData(prev => ({
                ...prev, 
                expiryDate: e.target.value
              }))}
              required
            />
          </div>
          <div>
            <Label htmlFor="cvv">CVV</Label>
            <Input
              id="cvv"
              placeholder="123"
              value={paymentData.cvv}
              onChange={(e) => setPaymentData(prev => ({
                ...prev, 
                cvv: e.target.value
              }))}
              required
            />
          </div>
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total (USD)</span>
          <span>${total}</span>
        </div>

        <div className="flex space-x-3">
          <Button 
            type="button"
            variant="outline" 
            onClick={() => setStep(1)}
            className="flex-1"
          >
            Back
          </Button>
          <Button 
            type="submit"
            className="flex-1 bg-[#FF385C] hover:bg-[#E31C5F] text-white"
          >
            Confirm and pay
          </Button>
        </div>
      </form>
    </div>
  );

  const renderStep3 = () => (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <CheckCircle className="w-16 h-16 text-green-500" />
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          Booking confirmed!
        </h3>
        <p className="text-gray-600">
          Your reservation has been confirmed. You'll receive a confirmation email shortly.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 text-left">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">Property:</span>
            <span>{property.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Dates:</span>
            <span>{format(checkIn, 'MMM dd')} - {format(checkOut, 'MMM dd')}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Guests:</span>
            <span>{guests}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Total paid:</span>
            <span className="font-semibold">${total}</span>
          </div>
        </div>
      </div>

      <Button 
        onClick={onClose}
        className="w-full bg-[#FF385C] hover:bg-[#E31C5F] text-white"
      >
        View booking details
      </Button>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {step === 1 && 'Review your booking'}
            {step === 2 && 'Payment details'}
            {step === 3 && 'Booking confirmed'}
          </DialogTitle>
        </DialogHeader>

        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;