public with sharing class PropertyClaimController {

    @AuraEnabled
    public static void claimPropertiesFromUI(List<Id> propertyIds, Id agentId) {

        if (propertyIds == null || propertyIds.isEmpty() || agentId == null) {
            throw new AuraHandledException('Please select properties and an agent.');
        }

        Savepoint sp = Database.setSavepoint();

        try {
            Contact agent = [
                SELECT Id, Default_Commission_Split__c
                FROM Contact
                WHERE Id = :agentId
                LIMIT 1
            ];

            List<Property_c__c> propertiesToUpdate = [
                SELECT Id, Status__c, Agent__c, Agent_Commission_Percentage__c
                FROM Property_c__c
                WHERE Id IN :propertyIds
                FOR UPDATE
            ];

            for (Property_c__c prop : propertiesToUpdate) {
                if (prop.Status__c != 'Open') {
                    throw new AuraHandledException('One or more selected properties are no longer open.');
                }

                if (prop.Agent__c != null) {
                    throw new AuraHandledException('One or more selected properties are already claimed.');
                }

                prop.Agent__c = agent.Id;
                prop.Status__c = 'Working';
                prop.Agent_Commission_Percentage__c = agent.Default_Commission_Split__c;
            }

            update propertiesToUpdate;

        } catch (Exception e) {
            Database.rollback(sp);
            throw new AuraHandledException(e.getMessage());
        }
    }

    @AuraEnabled
public static void approveCommission(Id propertyId, Decimal commissionPercentage) {

    Property_c__c propertyRecord = [
        SELECT Id,
               Status__c,
               Sales_Price__c,
               Agent_Commission_Percentage__c,
               Agent_Commission_Amount__c
        FROM Property_c__c
        WHERE Id = :propertyId
        LIMIT 1
    ];

    Decimal commissionAmount = 0;

    if (propertyRecord.Sales_Price__c != null && commissionPercentage != null) {
        commissionAmount =
            propertyRecord.Sales_Price__c * (commissionPercentage / 100);
    }

    propertyRecord.Agent_Commission_Percentage__c = commissionPercentage;
    propertyRecord.Agent_Commission_Amount__c = commissionAmount;
    propertyRecord.Status__c = 'Approved';

    update propertyRecord;
}
}