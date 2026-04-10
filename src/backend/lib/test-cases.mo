import Types "../types/test-cases";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  // --- Test Cases ---

  public func getAllTestCases(
    testCases : List.List<Types.TestCase>
  ) : [Types.TestCase] {
    Runtime.trap("not implemented");
  };

  public func addTestCases(
    testCases : List.List<Types.TestCase>,
    inputs : [Types.TestCaseInput],
    nextId : Nat,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  public func updateTestCaseStatus(
    testCases : List.List<Types.TestCase>,
    id : Common.TestCaseId,
    status : Types.TestCaseStatus,
  ) {
    Runtime.trap("not implemented");
  };

  // --- Clusters ---

  public func getAllClusters(
    clusters : List.List<Types.Cluster>
  ) : [Types.Cluster] {
    Runtime.trap("not implemented");
  };

  public func buildClusters(
    testCases : List.List<Types.TestCase>,
    clusters : List.List<Types.Cluster>,
    nextClusterId : Nat,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  // --- Reports ---

  public func getAllReports(
    reports : List.List<Types.Report>
  ) : [Types.Report] {
    Runtime.trap("not implemented");
  };

  public func createReport(
    testCases : List.List<Types.TestCase>,
    clusters : List.List<Types.Cluster>,
    reports : List.List<Types.Report>,
    nextReportId : Nat,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  // --- Dashboard ---

  public func getDashboardMetrics(
    testCases : List.List<Types.TestCase>,
    reports : List.List<Types.Report>,
  ) : Types.DashboardMetrics {
    Runtime.trap("not implemented");
  };

  // --- Settings ---

  public func getSettings(settings : Types.Settings) : Types.Settings {
    Runtime.trap("not implemented");
  };

  public func updateSettings(
    currentSettings : Types.Settings,
    newSettings : Types.Settings,
  ) : Types.Settings {
    Runtime.trap("not implemented");
  };

  // --- Seed Data ---

  public func seedTestCases(testCases : List.List<Types.TestCase>) : Nat {
    Runtime.trap("not implemented");
  };

  public func seedClusters(clusters : List.List<Types.Cluster>) {
    Runtime.trap("not implemented");
  };

  public func seedReports(reports : List.List<Types.Report>) {
    Runtime.trap("not implemented");
  };
};
