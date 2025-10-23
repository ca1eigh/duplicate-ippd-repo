import pandas as pd
from collections import defaultdict
from collections import deque
import re

'''
DOESN'T ACCOUNT FOR MAKE/BUY DECISION IN SCHEDULING YET
/// if buy, disregard all prerequisites?
DOESN'T ACCOUNT FOR NON EA QTY YET
TODO: Account for update of lead times based on user input (freeze previous nodes, update remaining nodes)
'''

class Node:
    def __init__(self, level, part_id, qty, um, description, mb, bom_exists, purch_lt, make_lt):
        self.level = level
        self.part_id = part_id
        self.qty = qty
        self.um = um
        self.description = description
        self.mb = mb    
        self.bom_exists = bom_exists
        self.purch_lt = purch_lt
        self.make_lt = make_lt

        self.consumers = {}  
        self.parents = []  
        self.corequisites = []
        self.urgency = 0
        self.earliest_start = 0
        self.finish_time = 0
        self.demand = 0
        self.make = False

    def get_min_time(self):
        times = [t for t in (self.purch_lt, self.make_lt) if t > 0]
        # if times and min(times) == self.make_lt:
        #     self.make = True
        return min(times) if times else 0


class DAGScheduler:
    def __init__(self, nodes, sink_id):
        self.nodes = nodes
        self.sink_id = sink_id
        self.graph = defaultdict(list)          # forward edges
        self.reverse_graph = defaultdict(list)  # reverse edges
        self.in_degree = defaultdict(int)

        self._build_graph()

    def _build_graph(self):
        # Create graph from consumers
        for node in self.nodes.values():
            for child_id in node.consumers:
                self.graph[node.part_id].append(child_id)
                self.reverse_graph[child_id].append(node.part_id)
                self.in_degree[child_id] += 1


    def _compute_urgency(self):
        # Compute urgency using DFS (Critical Path)
        visited = set()

        def dfs(node_id):
            node = self.nodes[node_id]
            if node_id in visited:
                return node.urgency
            visited.add(node_id)

            max_urgency = 0
            for child_id in self.graph.get(node_id, []):
                max_urgency = max(max_urgency, dfs(child_id))
            node.urgency = node.get_min_time() + max_urgency
            return node.urgency

        for node_id in self.nodes:
            dfs(node_id)

    def schedule(self):
        self._compute_urgency()  # keep urgency calculation if used for priority (optional)

        # Step 1: Initialize finish times for leaf nodes (nodes with no consumers)
        for node_id, node in self.nodes.items():
            if not node.consumers:
                node.earliest_start = 0
                node.finish_time = node.get_min_time()

        # Step 2: Iteratively propagate earliest_start times from children up to parents
        changed = True
        while changed:
            changed = False
            for node_id, node in self.nodes.items():
                if node.consumers:
                    # Calculate max finish time of all children (they must finish before this node starts)
                    max_child_finish = max(self.nodes[child_id].finish_time for child_id in node.consumers)

                    # If current earliest_start is less than max_child_finish, update it
                    if node.earliest_start < max_child_finish:
                        node.earliest_start = max_child_finish
                        node.finish_time = node.earliest_start + node.get_min_time()
                        changed = True

        # Optional: For nodes with no children that might not have finish_time set
        for node_id, node in self.nodes.items():
            if node.finish_time == 0:
                node.finish_time = node.earliest_start + node.get_min_time()

    def compute_demand(self):
        # if its not EA, do something
        for n in nodes.values():
                n.demand = 0

        root = nodes[final_product_id]
        root.demand = 1

        queue = deque([root.part_id])

        while queue:
            current_id = queue.popleft()
            current_node = nodes[current_id]

            for child_id, qty_per in current_node.consumers.items():
                child_node = nodes[child_id]
                # if(qty_per.is_integer()==False):
                #     print(f"Warning: Non-int QTY Per '{qty_per}' for part '{child_id}'. Treating as 1.")
                #     qty_per = 1
                child_node.demand += current_node.demand * qty_per
                queue.append(child_id)

    def report(self):
        print("\n--- DAG Schedule Report ---\n")
        for node in sorted(self.nodes.values(), key=lambda n: (n.earliest_start, n.level)):
            if node.part_id == self.sink_id:
                continue  # Skip synthetic root
            print(f"{node.part_id}: Start={node.earliest_start}, Finish={node.finish_time}, "
                f"Demand={node.demand}, LT={node.get_min_time()}, {'Make' if node.make else 'Buy'}")

# Helpers
def normalize_columns(df):
    cleaned_columns = {}
    for col in df.columns:
        clean_col = re.sub(r'\s+', ' ', col).strip()
        cleaned_columns[col] = clean_col
    df.rename(columns=cleaned_columns, inplace=True)
    return df

def match_columns(df):
    candidates = {
        'Level': ['Level'],
        'Part ID': ['Part ID', 'Part', 'Item', 'Part Number'],
        'QTY Per': ['QTY Per', 'Qty', 'Quantity', 'Qty Per'],
        'UM': ['UM', 'Unit', 'U M'],
        'Description': ['Description'],
        'Make/Buy': ['Make/Buy', 'M B', 'MB'],
        'BOM Exists': ['BOM Exists'],
        'Purch LT': ['Purch LT', 'Purchase Lead Time'],
        'Make LT': ['Make LT', 'Manufacturing Lead Time'],
    }

    col_mapping = {}
    for key, options in candidates.items():
        for opt in options:
            for col in df.columns:
                if opt.lower() in col.lower():
                    col_mapping[key] = col
                    break
            if key in col_mapping:
                break
        if key not in col_mapping:
            raise ValueError(f"Missing required column: {key}")
    return col_mapping

# MAIN ENTRY
if __name__ == "__main__":
    # file_path = 'A001-001 Proj File 20250919.xlsx'
    file_path = 'test.xlsx'

    df = pd.read_excel(file_path, skiprows=2)
    df = normalize_columns(df)
    col_map = match_columns(df)

    nodes = {}
    stack = []  # To track parent nodes by level

    # Step 1: Build nodes and establish parent-child relations using stack
    for _, row in df.iterrows():
        level = int(row[col_map['Level']])
        part_id = str(row[col_map['Part ID']]).strip()
        qty = row[col_map['QTY Per']] if pd.notna(row[col_map['QTY Per']]) else 1
        um = row[col_map['UM']]
        description = row[col_map['Description']]
        mb = str(row[col_map['Make/Buy']]).strip() if pd.notna(row[col_map['Make/Buy']]) else 'M'
        bom_exists = bool(row[col_map['BOM Exists']]) if pd.notna(row[col_map['BOM Exists']]) else False
        purch_lt = row[col_map['Purch LT']] if pd.notna(row[col_map['Purch LT']]) else 0
        make_lt = row[col_map['Make LT']] if pd.notna(row[col_map['Make LT']]) else 0


        nodes[part_id] = Node(level, part_id, qty, um, description, mb, bom_exists, purch_lt, make_lt)

        # Decide make or buy here, separate from get_min_time
        nodes[part_id].make = False
        if nodes[part_id].make_lt > 0 and (nodes[part_id].purch_lt == 0 or nodes[part_id].make_lt <= nodes[part_id].purch_lt):
            nodes[part_id].make = True

        # Pop stack while top level >= current level (moving up in hierarchy)
        while stack and stack[-1][0] >= level:
            stack.pop()

        # The new top of the stack is the parent
        if stack:
            parent_level, parent_id = stack[-1]
            nodes[parent_id].consumers[part_id] = qty

        # Push current node onto stack
        stack.append((level, part_id))

    # Step 2: Add synthetic final product node
    final_product_id = "FINAL_PRODUCT"
    final_node = Node(
        level=0, part_id=final_product_id, qty=1, um="", 
        description="Synthetic Final Product", mb="M", 
        bom_exists=True, purch_lt=0, make_lt=0
    )

    # Step 3: Connect synthetic final product to all root nodes (nodes with no parents)
    # Find roots (nodes not consumed by anyone)
    all_consumed = set()
    for node in nodes.values():
        all_consumed.update(node.consumers.keys())

    roots = [nid for nid in nodes if nid not in all_consumed]

    for root_id in roots:
        final_node.consumers[root_id] = nodes[root_id].qty

    nodes[final_product_id] = final_node

    # Step 4: Schedule
    scheduler = DAGScheduler(nodes, final_product_id)
    scheduler.schedule()

    scheduler.compute_demand()

    # Step 6: Report results
    scheduler.report()

    # Step 7: Output to Excel
    rows = []
    for node in scheduler.nodes.values():
        if node.part_id != final_product_id:
            row = {
                'Part ID': node.part_id,
                'Level': node.level,
                'Description': node.description,
                'Demand': node.demand,
                'Lead Time': node.get_min_time(),
                'Start Time': node.earliest_start,
                'Finish Time': node.finish_time,
                'Make/Buy': 'Make' if node.make else 'Buy'
            }
            rows.append(row)

    output_df = pd.DataFrame(rows)
    output_df.sort_values(by=['Start Time', 'Finish Time'], inplace=True)

    output_path = f"schedule_output_{final_product_id}.xlsx"
    output_df.to_excel(output_path, index=False)

    print(f"\nSchedule exported to: {output_path}")