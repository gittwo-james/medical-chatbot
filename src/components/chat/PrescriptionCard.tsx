import React from 'react';
import { Prescription } from '../../types';
import { AlertTriangle, Pill } from 'lucide-react';

interface PrescriptionCardProps {
  prescription: Prescription;
}

const PrescriptionCard: React.FC<PrescriptionCardProps> = ({ prescription }) => {
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <Pill className="text-green-600 mr-2" size={20} />
        <h3 className="text-green-800 font-medium">Suggested Treatment</h3>
      </div>
      
      <div className="mb-3">
        <h4 className="text-sm font-medium text-gray-700 mb-1">Symptoms Identified:</h4>
        <div className="flex flex-wrap gap-1">
          {prescription.symptoms.map((symptom, index) => (
            <span 
              key={index} 
              className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
            >
              {symptom}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mb-3">
        <h4 className="text-sm font-medium text-gray-700 mb-1">Possible Conditions:</h4>
        <div className="flex flex-wrap gap-1">
          {prescription.possibleConditions.map((condition, index) => (
            <span 
              key={index} 
              className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full"
            >
              {condition}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mb-3">
        <h4 className="text-sm font-medium text-gray-700 mb-1">Suggested Medicines:</h4>
        <div className="space-y-2">
          {prescription.medicines.map((medicine, index) => (
            <div key={index} className="bg-white p-2 rounded border border-gray-200">
              <p className="font-medium text-gray-800">{medicine.name}</p>
              <p className="text-sm text-gray-600">Dosage: {medicine.dosage}</p>
              <p className="text-sm text-gray-600">Frequency: {medicine.frequency}</p>
              <p className="text-sm text-gray-600">Duration: {medicine.duration}</p>
              {medicine.notes && (
                <p className="text-xs text-gray-500 mt-1">Note: {medicine.notes}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 flex items-start">
        <AlertTriangle className="text-yellow-500 mr-2 flex-shrink-0 mt-0.5" size={16} />
        <div>
          <p className="text-sm text-yellow-700 font-medium">Important Medical Disclaimer</p>
          <p className="text-xs text-yellow-600 mt-1">
            {prescription.advice}
          </p>
          <p className="text-xs text-yellow-600 mt-1">
            This is not a professional medical diagnosis. If your symptoms are severe or persistent,
            please seek immediate medical attention.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionCard;