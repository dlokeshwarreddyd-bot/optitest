import Common "common";

module {
  public type TestCaseStatus = { #active; #redundant; #optimized; #pending };
  public type TestCasePriority = { #high; #medium; #low };

  public type TestCase = {
    id : Common.TestCaseId;
    name : Text;
    category : Text;
    status : TestCaseStatus;
    priority : TestCasePriority;
    lastUpdated : Common.Timestamp;
    description : Text;
  };

  public type TestCaseInput = {
    name : Text;
    category : Text;
    priority : TestCasePriority;
    description : Text;
  };

  public type Cluster = {
    clusterId : Common.ClusterId;
    clusterName : Text;
    testCases : [Common.TestCaseId];
    similarityScore : Float;
  };

  public type Report = {
    id : Common.ReportId;
    analysisDate : Common.Timestamp;
    totalTests : Nat;
    redundantTests : Nat;
    optimizedTests : Nat;
    coverageScore : Float;
    timeSaved : Float;
  };

  public type DashboardMetrics = {
    totalTestCases : Nat;
    redundancyPercentage : Float;
    timeSaved : Float;
    coverageScore : Float;
    activeTests : Nat;
    optimizedTests : Nat;
    lastAnalysisDate : ?Common.Timestamp;
  };

  public type Settings = {
    sensitivityLevel : Float;
    coverageThreshold : Float;
    timeBudget : Float;
  };

  public type AnalysisStatus = { #idle; #running; #complete; #failed };
};
