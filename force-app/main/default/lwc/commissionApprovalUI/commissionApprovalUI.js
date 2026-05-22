import { LightningElement, track } from 'lwc';

import fetchPendingApprovalProperties
from '@salesforce/apex/PropertyService.fetchPendingApprovalProperties';
import approveCommission
from '@salesforce/apex/PropertyClaimController.approveCommission';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class CommissionApprovalUI extends LightningElement {

    @track properties = [];
    isLoading = false;

    connectedCallback() {
        this.loadProperties();
    }

    loadProperties() {
    this.isLoading = true;

    fetchPendingApprovalProperties()
        .then(result => {
            this.properties = result;
        })
        .catch(error => {
            this.showToast('Error', error.body ? error.body.message : 'Failed to load properties', 'error');
        })
        .finally(() => {
            this.isLoading = false;
        });
}

    handleCommissionChange(event) {
    const propertyId = event.target.dataset.id;
    const newCommission = event.target.value;

    this.properties = this.properties.map(property => {
        if (property.Id === propertyId) {
            return {
                ...property,
                Agent_Commission_Percentage__c: newCommission
            };
        }

        return property;
    });
}
    
        

    handleApprove(event) {
    const propertyId = event.target.dataset.id;

    const selectedProperty = this.properties.find(
        property => property.Id === propertyId
    );

    this.isLoading = true;

    approveCommission({
        propertyId: propertyId,
        commissionPercentage: selectedProperty.Agent_Commission_Percentage__c
    })
        .then(() => {
            this.showToast(
                'Success',
                'Commission approved successfully!',
                'success'
            );

            this.loadProperties();
        })
        .catch(error => {
            console.error(error);

            this.showToast(
                'Error',
                error.body ? error.body.message : 'Approval failed',
                'error'
            );
        })
        .finally(() => {
            this.isLoading = false;
        });
}

    showToast(title, message, variant) {

    this.dispatchEvent(
        new ShowToastEvent({
            title,
            message,
            variant
        })
    );

}
}