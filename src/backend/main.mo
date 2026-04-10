import Types "types/test-cases";
import List "mo:core/List";
import TestCasesApi "mixins/test-cases-api";

actor {
  let testCases = List.empty<Types.TestCase>();
  let clusters = List.empty<Types.Cluster>();
  let reports = List.empty<Types.Report>();
  var nextTestCaseId = { var value : Nat = 1 };
  var nextClusterId = { var value : Nat = 1 };
  var nextReportId = { var value : Nat = 1 };
  var settings = {
    var value : Types.Settings = {
      sensitivityLevel = 0.75;
      coverageThreshold = 0.80;
      timeBudget = 60.0;
    }
  };

  include TestCasesApi(
    testCases,
    clusters,
    reports,
    nextTestCaseId,
    nextClusterId,
    nextReportId,
    settings,
  );
};
