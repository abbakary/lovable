import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  User, 
  Phone, 
  Mail, 
  Building2, 
  MapPin,
  Clock,
  FileText,
  AlertCircle,
  CheckCircle2,
  Wrench
} from "lucide-react";
import { useCustomerStore } from "@/hooks/useCustomerStore";
import { useVisitTracking } from "@/hooks/useVisitTracking";
import { Customer, CustomerType, VisitType, ServiceCategory, GovernmentCustomerType, NGOCustomerType, PrivateCustomerType, PersonalCustomerType, ServiceDetails } from "@/types";
import ServiceDetailsForm from "@/components/Services/ServiceDetailsForm";
import { toast } from "sonner";

interface MultiStepCustomerFormProps {
  isOpen: boolean;
  onClose: () => void;
  draftId?: string;
  onSuccess?: (customer: Customer) => void;
}

interface FormData {
  // Basic Information
  firstName: string;
  lastName: string;
  companyName: string;
  type: CustomerType | '';
  subType: string;
  
  // Contact & Address
  phone: string;
  email: string;
  alternativePhone: string;
  street: string;
  city: string;
  district: string;
  country: string;
  
  // Business Information
  businessRegistrationNumber: string;
  taxId: string;
  contactPerson: string;
  
  // Visit Context
  createVisit: boolean;
  visitType: VisitType | '';
  serviceCategory: ServiceCategory | '';
  arrivalTime: string;
  departureTime: string;
  desiredService: string;
  salesProductType: string;
  salesQuantity: string;
  salesValue: string;
  
  notes: string;
}

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  companyName: '',
  type: '',
  subType: '',
  phone: '',
  email: '',
  alternativePhone: '',
  street: '',
  city: '',
  district: '',
  country: 'Tanzania',
  businessRegistrationNumber: '',
  taxId: '',
  contactPerson: '',
  createVisit: false,
  visitType: '',
  serviceCategory: '',
  arrivalTime: '',
  departureTime: '',
  desiredService: '',
  salesProductType: '',
  salesQuantity: '',
  salesValue: '',
  notes: ''
};

const steps = [
  { id: 1, title: 'Basic Information', icon: User },
  { id: 2, title: 'Contact & Address', icon: Phone },
  { id: 3, title: 'Business Information', icon: Building2 },
  { id: 4, title: 'Visit Context', icon: Clock },
];

const getSubTypeOptions = (type: CustomerType) => {
  switch (type) {
    case 'government':
      return [
        { value: 'ministry', label: 'Ministry' },
        { value: 'agency', label: 'Government Agency' },
        { value: 'council', label: 'Local Council' },
        { value: 'parastatal', label: 'Parastatal' },
      ];
    case 'ngo':
      return [
        { value: 'international', label: 'International NGO' },
        { value: 'local', label: 'Local NGO' },
        { value: 'religious', label: 'Religious Organization' },
        { value: 'community', label: 'Community Based Organization' },
      ];
    case 'private':
      return [
        { value: 'company', label: 'Limited Company' },
        { value: 'partnership', label: 'Partnership' },
        { value: 'sole_proprietorship', label: 'Sole Proprietorship' },
      ];
    case 'personal':
      return [
        { value: 'owner', label: 'Vehicle Owner' },
        { value: 'driver', label: 'Driver (Bringing for service)' },
      ];
    default:
      return [];
  }
};

const serviceCategories = [
  { value: 'car_service', label: 'General Car Service' },
  { value: 'tire_service', label: 'Tire Service' },
  { value: 'oil_change', label: 'Oil Change' },
  { value: 'brake_service', label: 'Brake Service' },
  { value: 'battery_service', label: 'Battery Service' },
  { value: 'consultation', label: 'Consultation' },
  { value: 'parts_sales', label: 'Parts Sales' },
  { value: 'tire_sales', label: 'Tire Sales' },
];

export const MultiStepCustomerForm: React.FC<MultiStepCustomerFormProps> = ({
  isOpen,
  onClose,
  draftId,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [serviceDetails, setServiceDetails] = useState<ServiceDetails | null>(null);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isDraft, setIsDraft] = useState(false);
  
  const { addCustomer, saveDraft, getDraft, finalizeDraft, deleteDraft } = useCustomerStore();
  const { createVisit } = useVisitTracking();

  // Load draft if provided
  useEffect(() => {
    if (draftId && isOpen) {
      const draft = getDraft(draftId);
      if (draft) {
        setCurrentStep(draft.step);
        setIsDraft(true);
        // Convert draft data to form format
        const draftData = draft.data;
        setFormData(prev => ({
          ...prev,
          firstName: draftData.firstName || '',
          lastName: draftData.lastName || '',
          companyName: draftData.companyName || '',
          type: draftData.type || '',
          subType: draftData.subType || '',
          phone: draftData.phone || '',
          email: draftData.email || '',
          alternativePhone: draftData.alternativePhone || '',
          street: draftData.address?.street || '',
          city: draftData.address?.city || '',
          district: draftData.address?.district || '',
          country: draftData.address?.country || 'Tanzania',
          businessRegistrationNumber: draftData.businessRegistrationNumber || '',
          taxId: draftData.taxId || '',
          contactPerson: draftData.contactPerson || '',
          notes: draftData.notes || '',
        }));
      }
    }
  }, [draftId, isOpen, getDraft]);

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {};
    
    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.type) newErrors.type = 'Customer type is required';
        if (formData.type && !formData.subType) newErrors.subType = 'Sub-type is required';
        break;
      
      case 2:
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        break;
      
      case 3:
        if (formData.type !== 'personal') {
          if (!formData.businessRegistrationNumber.trim()) {
            newErrors.businessRegistrationNumber = 'Business registration number is required';
          }
        }
        break;
      
      case 4:
        if (formData.createVisit) {
          if (!formData.visitType) newErrors.visitType = 'Visit type is required';
          if (formData.visitType === 'service' && !formData.serviceCategory) {
            newErrors.serviceCategory = 'Service category is required for service visits';
          }
          if (formData.visitType === 'sales' && !formData.salesProductType.trim()) {
            newErrors.salesProductType = 'Product type is required for sales visits';
          }
        }
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length) {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSaveDraft = () => {
    const customerData = convertFormToCustomer();
    const savedDraft = saveDraft(currentStep, customerData, draftId);
    setIsDraft(true);
    toast.success('Draft saved successfully');
    return savedDraft.id;
  };

  const convertFormToCustomer = (): Partial<Customer> => {
    return {
      firstName: formData.firstName,
      lastName: formData.lastName,
      companyName: formData.companyName || undefined,
      type: formData.type as CustomerType,
      subType: formData.subType as any,
      phone: formData.phone,
      email: formData.email || undefined,
      alternativePhone: formData.alternativePhone || undefined,
      address: {
        street: formData.street || undefined,
        city: formData.city || undefined,
        district: formData.district || undefined,
        country: formData.country || undefined,
      },
      businessRegistrationNumber: formData.businessRegistrationNumber || undefined,
      taxId: formData.taxId || undefined,
      contactPerson: formData.contactPerson || undefined,
      notes: formData.notes || undefined,
      isComplete: false,
      isDraft: true,
    };
  };

  const handleSubmit = () => {
    // Validate all steps
    let isValid = true;
    for (let i = 1; i <= steps.length; i++) {
      if (!validateStep(i)) {
        isValid = false;
        break;
      }
    }

    if (!isValid) {
      toast.error('Please fix all validation errors before submitting');
      return;
    }

    try {
      const customerData = convertFormToCustomer();
      
      let customer: Customer;
      if (isDraft && draftId) {
        customer = finalizeDraft(draftId)!;
      } else {
        customer = addCustomer({
          ...customerData,
          isComplete: true,
          isDraft: false,
        } as Omit<Customer, 'id' | 'registrationDate' | 'totalOrders' | 'totalSpent'>);
      }

      // Create visit if requested
      if (formData.createVisit && formData.visitType) {
        const visitData = {
          customerId: customer.id,
          customerName: `${customer.firstName} ${customer.lastName}`,
          type: formData.visitType as VisitType,
          arrivalTime: formData.arrivalTime ? new Date(formData.arrivalTime) : undefined,
          serviceDetails: formData.visitType === 'service' && serviceDetails ? serviceDetails : undefined,
          salesDetails: formData.visitType === 'sales' ? {
            productType: formData.salesProductType,
            quantity: formData.salesQuantity ? parseInt(formData.salesQuantity) : undefined,
            estimatedValue: formData.salesValue ? parseFloat(formData.salesValue) : undefined,
          } : undefined,
          notes: formData.notes || undefined,
        };
        
        createVisit(visitData);
        
        if (formData.visitType === 'service' && serviceDetails) {
          toast.success(`Customer registered and ${formData.serviceCategory?.replace('_', ' ')} visit created successfully!`);
        } else {
          toast.success('Customer registered and visit created successfully!');
        }
      } else {
        toast.success('Customer registered successfully!');
      }

      onSuccess?.(customer);
      onClose();
      
      // Reset form
      setFormData(initialFormData);
      setServiceDetails(null);
      setCurrentStep(1);
      setErrors({});
      setIsDraft(false);
      
    } catch (error) {
      toast.error('Failed to register customer. Please try again.');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateFormData('firstName', e.target.value)}
                  placeholder="Enter first name"
                  className={errors.firstName ? 'border-destructive' : ''}
                />
                {errors.firstName && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.firstName}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateFormData('lastName', e.target.value)}
                  placeholder="Enter last name"
                  className={errors.lastName ? 'border-destructive' : ''}
                />
                {errors.lastName && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName">Company/Organization Name</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => updateFormData('companyName', e.target.value)}
                placeholder="Enter company or organization name (optional)"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Customer Type *</Label>
                <Select value={formData.type} onValueChange={(value) => {
                  updateFormData('type', value);
                  updateFormData('subType', ''); // Reset sub-type when type changes
                }}>
                  <SelectTrigger className={errors.type ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select customer type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="government">Government</SelectItem>
                    <SelectItem value="ngo">NGO</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
                {errors.type && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.type}
                  </p>
                )}
              </div>

              {formData.type && (
                <div className="space-y-2">
                  <Label>Sub-type *</Label>
                  <Select value={formData.subType} onValueChange={(value) => updateFormData('subType', value)}>
                    <SelectTrigger className={errors.subType ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select sub-type" />
                    </SelectTrigger>
                    <SelectContent>
                      {getSubTypeOptions(formData.type as CustomerType).map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.subType && (
                    <p className="text-sm text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.subType}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  placeholder="+255 XXX XXX XXX"
                  className={errors.phone ? 'border-destructive' : ''}
                />
                {errors.phone && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="alternativePhone">Alternative Phone</Label>
                <Input
                  id="alternativePhone"
                  value={formData.alternativePhone}
                  onChange={(e) => updateFormData('alternativePhone', e.target.value)}
                  placeholder="+255 XXX XXX XXX"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                placeholder="example@email.com"
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-4">
              <h4 className="font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address Information
              </h4>
              
              <div className="space-y-2">
                <Label htmlFor="street">Street Address</Label>
                <Input
                  id="street"
                  value={formData.street}
                  onChange={(e) => updateFormData('street', e.target.value)}
                  placeholder="Street address"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                    placeholder="City"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="district">District</Label>
                  <Input
                    id="district"
                    value={formData.district}
                    onChange={(e) => updateFormData('district', e.target.value)}
                    placeholder="District"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={formData.country}
                  onChange={(e) => updateFormData('country', e.target.value)}
                  placeholder="Country"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        if (formData.type === 'personal') {
          return (
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-green-500" />
              <h3 className="text-lg font-medium mb-2">Business Information Not Required</h3>
              <p className="text-muted-foreground">
                Since this is a personal customer, business information is not needed.
              </p>
            </div>
          );
        }

        return (
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Business Information
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="businessRegNumber">Business Registration Number *</Label>
                <Input
                  id="businessRegNumber"
                  value={formData.businessRegistrationNumber}
                  onChange={(e) => updateFormData('businessRegistrationNumber', e.target.value)}
                  placeholder="Registration number"
                  className={errors.businessRegistrationNumber ? 'border-destructive' : ''}
                />
                {errors.businessRegistrationNumber && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.businessRegistrationNumber}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="taxId">Tax ID</Label>
                <Input
                  id="taxId"
                  value={formData.taxId}
                  onChange={(e) => updateFormData('taxId', e.target.value)}
                  placeholder="Tax identification number"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactPerson">Contact Person</Label>
              <Input
                id="contactPerson"
                value={formData.contactPerson}
                onChange={(e) => updateFormData('contactPerson', e.target.value)}
                placeholder="Primary contact person name"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Visit Context
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="createVisit"
                  checked={formData.createVisit}
                  onChange={(e) => updateFormData('createVisit', e.target.checked)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="createVisit">Create a visit record for this registration</Label>
              </div>

              {formData.createVisit && (
                <div className="space-y-4 border-l-2 border-primary pl-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Visit Type *</Label>
                      <Select value={formData.visitType} onValueChange={(value) => {
                        updateFormData('visitType', value);
                        if (value !== 'service') {
                          updateFormData('serviceCategory', '');
                          setServiceDetails(null);
                        }
                      }}>
                        <SelectTrigger className={errors.visitType ? 'border-destructive' : ''}>
                          <SelectValue placeholder="Select visit type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ask">Ask (Inquiry)</SelectItem>
                          <SelectItem value="service">Service</SelectItem>
                          <SelectItem value="sales">Sales</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.visitType && (
                        <p className="text-sm text-destructive flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.visitType}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="arrivalTime">Arrival Time</Label>
                      <Input
                        id="arrivalTime"
                        type="datetime-local"
                        value={formData.arrivalTime}
                        onChange={(e) => updateFormData('arrivalTime', e.target.value)}
                      />
                    </div>
                  </div>

                  {formData.visitType === 'service' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Service Category *</Label>
                        <Select value={formData.serviceCategory} onValueChange={(value) => {
                          updateFormData('serviceCategory', value);
                          setServiceDetails(null); // Reset service details when category changes
                        }}>
                          <SelectTrigger className={errors.serviceCategory ? 'border-destructive' : ''}>
                            <SelectValue placeholder="Select service category" />
                          </SelectTrigger>
                          <SelectContent>
                            {serviceCategories.map(category => (
                              <SelectItem key={category.value} value={category.value}>
                                {category.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.serviceCategory && (
                          <p className="text-sm text-destructive flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.serviceCategory}
                          </p>
                        )}
                      </div>

                      {formData.serviceCategory && (
                        <div className="border-l-2 border-primary/30 pl-4">
                          <h5 className="font-medium mb-4 flex items-center gap-2">
                            <Wrench className="w-4 h-4" />
                            Service Details
                          </h5>
                          <ServiceDetailsForm
                            serviceCategory={formData.serviceCategory as ServiceCategory}
                            onServiceDetailsChange={setServiceDetails}
                            initialDetails={serviceDetails || undefined}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {formData.visitType === 'sales' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="salesProductType">Product Type *</Label>
                        <Input
                          id="salesProductType"
                          value={formData.salesProductType}
                          onChange={(e) => updateFormData('salesProductType', e.target.value)}
                          placeholder="Type of product for sale"
                          className={errors.salesProductType ? 'border-destructive' : ''}
                        />
                        {errors.salesProductType && (
                          <p className="text-sm text-destructive flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.salesProductType}
                          </p>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="salesQuantity">Quantity</Label>
                          <Input
                            id="salesQuantity"
                            type="number"
                            value={formData.salesQuantity}
                            onChange={(e) => updateFormData('salesQuantity', e.target.value)}
                            placeholder="Quantity"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="salesValue">Estimated Value (TSh)</Label>
                          <Input
                            id="salesValue"
                            type="number"
                            value={formData.salesValue}
                            onChange={(e) => updateFormData('salesValue', e.target.value)}
                            placeholder="0.00"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                placeholder="Any additional information or special requirements"
                rows={4}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            {isDraft ? 'Continue Customer Registration' : 'New Customer Registration'}
            {isDraft && <Badge variant="outline">Draft</Badge>}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {currentStep} of {steps.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Navigation */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                    isCompleted ? 'bg-primary border-primary text-primary-foreground' :
                    isActive ? 'border-primary text-primary' :
                    'border-muted text-muted-foreground'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>
                  <div className="ml-2">
                    <div className={`text-sm font-medium ${
                      isActive ? 'text-primary' : 
                      isCompleted ? 'text-foreground' : 
                      'text-muted-foreground'
                    }`}>
                      {step.title}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-8 h-px bg-border mx-4" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Step Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {React.createElement(steps[currentStep - 1].icon, { className: "w-5 h-5" })}
                {steps[currentStep - 1].title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderStepContent()}
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={prevStep} 
                disabled={currentStep === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              {currentStep < steps.length ? (
                <Button onClick={nextStep}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-gradient-primary border-0">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Complete Registration
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
