public with sharing class PropertyService {

    @AuraEnabled(cacheable=true)
    public static List<Property_c__c> fetchOpenProperties() {

        return [
            SELECT Id,
                   Name,
                   Status__c,
                   Sales_Price__c,
                   Property_City__c,
                   Property_State__c,
                   sales_office__r.Name,
                   Agent__c
            FROM Property_c__c
            WHERE Status__c = 'Open'
        ];
    }

    @AuraEnabled(cacheable=true)
    public static List<Property_c__c> fetchAgentCommissions(Id agentId) {

        return [
            SELECT Id,
                   Name,
                   Agent_Commission_Amount__c,
                   Agent_Commission_Percentage__c,
                   Sales_Price__c,
                   Status__c
            FROM Property_c__c
            WHERE Agent__c = :agentId
        ];
    }

    @AuraEnabled(cacheable=true)
    public static List<Property_c__c> fetchPropertiesByRegionCity(
        String city,
        String state
    ) {

        return [
            SELECT Id,
                   Name,
                   Status__c,
                   Property_City__c,
                   Property_State__c,
                   Sales_Price__c
            FROM Property_c__c
            WHERE Property_City__c = :city
            AND Property_State__c = :state
            AND Status__c = 'Open'
        ];
    }

    @AuraEnabled(cacheable=true)
    public static List<Property_c__c> fetchPendingApprovalProperties() {

    return [

        SELECT Id,
               Name,
               Status__c,
               Sales_Price__c,
               Agent_Commission_Percentage__c,
               Agent_Commission_Amount__c,
               Property_City__c,
               Property_State__c,
               Agent__r.Name

        FROM Property_c__c

        WHERE Status__c = 'Pending Approval'
    ];
}

}