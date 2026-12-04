/**
 * Exercise 11: Build an org chart
 *
 * You're building a company directory page. The HR API returns a flat list of employees, and each one says who their manager is.
 * The UI shows an org chart that starts from one person at the top, the CEO.
 * Build the tree and return the single root object, not an array.
 * 
  const result = {
      id: "e1", managerId: null, name: "Ada", title: "CEO", level: 0,
      reports: [
          {
          id: "e2", managerId: "e1", name: "Bea", title: "Engineering Lead", level: 1,
          reports: [
              { id: "e4", managerId: "e2", name: "Dan", title: "Frontend Dev", level: 2, reports: [] },
              { id: "e5", managerId: "e2", name: "Eve", title: "Backend Dev",  level: 2, reports: [] },
          ],
          },
          { id: "e3", managerId: "e1", name: "Cal", title: "Design Lead", level: 1, reports: [] },
      ],
  }
 * 
 * 
 */

interface Employee {
  id: string;
  managerId: string | null;
  name: string;
  title: string;
}

interface OrgNode extends Employee {
  level: number; // CEO = 0, their reports = 1, and so on
  reports: OrgNode[];
}

function buildOrgChart(employees: Employee[]): OrgNode {
  const nodes = new Map<string, OrgNode>(
    employees.map((employee) => [
      employee.id,
      { ...employee, reports: [], level: 0 },
    ]),
  );

  let root;

  for (const node of nodes.values()) {
    if (node.managerId === null) {
      root = node;
      continue;
    }

    const managerNode = nodes.get(node.managerId);

    if (managerNode) {
      managerNode.reports.push(node);
    }
  }

  return root;
}

const employees: Employee[] = [
  { id: "e4", managerId: "e2", name: "Dan", title: "Frontend Dev" },
  { id: "e2", managerId: "e1", name: "Bea", title: "Engineering Lead" },
  { id: "e1", managerId: null, name: "Ada", title: "CEO" },
  { id: "e5", managerId: "e2", name: "Eve", title: "Backend Dev" },
  { id: "e3", managerId: "e1", name: "Cal", title: "Design Lead" },
];

const orgChart = buildOrgChart(employees);

const processItem = (orgNode: OrgNode) => {
  if (orgNode.reports.length === 0) {
    return;
  }

  if (orgNode.reports.length) {
    for (const report of orgNode.reports) {
      report.level = orgNode.level + 1;
      processItem(report);
    }
  }
};

processItem(orgChart);

console.dir(orgChart);
