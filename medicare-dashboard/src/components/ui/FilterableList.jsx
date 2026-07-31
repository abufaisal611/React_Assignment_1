
import React from 'react';
import EmptyState from './EmptyState.jsx';


const FilterableList = ({ items, renderItem, emptyMessage, emptySubtitle }) => {
  if (!items || items.length === 0) {
    return <EmptyState message={emptyMessage} subtitle={emptySubtitle} />;
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
};

export default FilterableList;