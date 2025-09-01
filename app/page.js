import { Table } from 'antd';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Class',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Score',
    dataIndex: 'score',
    key: 'score',
  },
];

const dataSource = [
  {
    key: '1',
    name: 'John',
    class: '10A',
    score: 95,
  },
  {
    key: '2',
    name: 'Smith',
    class: '10B',
    score: 88,
  },
  {
    key: '3',
    name: 'Bob',
    class: '10A',
    score: 92,
  },
  {
    key: '4',
    name: 'Alice',
    class: '10C',
    score: 87,
  },
  {
    key: '5',
    name: 'Wilson',
    class: '10B',
    score: 90,
  },
];

export default function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Ant Design Table</h1>
      <Table dataSource={dataSource} columns={columns} />
    </div>
  );
}
