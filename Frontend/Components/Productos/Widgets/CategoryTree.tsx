"use client";

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FolderOpen, Plus, Edit2, Trash2 } from 'lucide-react';
import styles from './CategoryTree.module.css';

export interface CategoryNode {
  id: string;
  name: string;
  parentId: string | null;
  children?: CategoryNode[];
  productCount?: number;
}

interface CategoryTreeProps {
  categories: CategoryNode[];
  selectedCategoryId?: string;
  onSelect?: (category: CategoryNode) => void;
  onAdd?: (parentId: string | null) => void;
  onEdit?: (category: CategoryNode) => void;
  onDelete?: (category: CategoryNode) => void;
}

const CategoryTree: React.FC<CategoryTreeProps> = ({
  categories,
  selectedCategoryId,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  // Build tree structure from flat list
  const buildTree = (nodes: CategoryNode[]): CategoryNode[] => {
    const nodeMap = new Map<string, CategoryNode>();
    const rootNodes: CategoryNode[] = [];

    // Create map of all nodes
    nodes.forEach(node => {
      nodeMap.set(node.id, { ...node, children: [] });
    });

    // Build tree structure
    nodes.forEach(node => {
      const nodeWithChildren = nodeMap.get(node.id)!;
      if (node.parentId === null) {
        rootNodes.push(nodeWithChildren);
      } else {
        const parent = nodeMap.get(node.parentId);
        if (parent) {
          if (!parent.children) parent.children = [];
          parent.children.push(nodeWithChildren);
        }
      }
    });

    return rootNodes;
  };

  const tree = buildTree(categories);

  const toggleExpand = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const handleNodeClick = (node: CategoryNode, e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect?.(node);
  };

  const handleAdd = (parentId: string | null, e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd?.(parentId);
  };

  const handleEdit = (node: CategoryNode, e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit?.(node);
  };

  const handleDelete = (node: CategoryNode, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`¿Está seguro de eliminar la categoría "${node.name}"?`)) {
      onDelete?.(node);
    }
  };

  const renderNode = (node: CategoryNode, level: number = 0): React.ReactNode => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.id);
    const isSelected = selectedCategoryId === node.id;

    // Calculate padding in rem units (spacing-6 is 1.5rem)
    const indentRem = level * 1.5;

    return (
      <div key={node.id} className={styles.treeNode}>
        <div
          className={`${styles.nodeContent} ${isSelected ? styles.selected : ''}`}
          style={{ paddingLeft: `${indentRem}rem` }}
          onClick={(e) => handleNodeClick(node, e)}
        >
          <div className={styles.nodeMain}>
            {hasChildren ? (
              <button
                className={styles.expandButton}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(node.id);
                }}
              >
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
            ) : (
              <span className={styles.spacer} />
            )}
            <div className={styles.nodeIcon}>
              {isExpanded ? <FolderOpen size={18} /> : <Folder size={18} />}
            </div>
            <span className={styles.nodeName}>{node.name}</span>
            {node.productCount !== undefined && (
              <span className={styles.productCount}>({node.productCount})</span>
            )}
          </div>
          <div className={styles.nodeActions}>
            <button
              className={styles.actionButton}
              onClick={(e) => handleAdd(node.id, e)}
              title="Agregar subcategoría"
            >
              <Plus size={14} />
            </button>
            <button
              className={styles.actionButton}
              onClick={(e) => handleEdit(node, e)}
              title="Editar categoría"
            >
              <Edit2 size={14} />
            </button>
            <button
              className={styles.actionButton}
              onClick={(e) => handleDelete(node, e)}
              title="Eliminar categoría"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div className={styles.children}>
            {node.children!.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.categoryTreeContainer}>
      <div className={styles.treeHeader}>
        <h3 className={styles.widgetTitle}>2.D.1. Árbol de categorías</h3>
        <button
          className={styles.addRootButton}
          onClick={() => onAdd?.(null)}
          title="Agregar categoría raíz"
        >
          <Plus size={16} />
          Agregar raíz
        </button>
      </div>
      <div className={styles.treeContent}>
        {tree.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay categorías definidas</p>
            <small>Agregue categorías para organizar sus productos</small>
          </div>
        ) : (
          tree.map(node => renderNode(node))
        )}
      </div>
    </div>
  );
};

export default CategoryTree;

